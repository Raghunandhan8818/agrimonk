import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Link } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import { useScrollToHash } from './hooks/useScrollToHash';
import { whatsappUrl } from './config/contact';

beforeEach(() => {
  global.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

const renderAt = (ui, path = '/') =>
  render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);

test.each([
  ['home', Home],
  ['courses', Courses],
])('%s page has no dummy links', (_, Page) => {
  const { container } = renderAt(<Page />);
  expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0);
});

test.each([
  ['home', Home],
  ['courses', Courses],
])('%s page has no subscribe, View Course or removed footer items', (_, Page) => {
  renderAt(<Page />);
  [/subscribe/i, /view course/i].forEach((name) =>
    expect(screen.queryByRole('button', { name })).not.toBeInTheDocument()
  );
  [/facebook/i, /linkedin/i, /faqs/i, /privacy policy/i, /terms/i, /refund/i].forEach(
    (text) => {
      expect(screen.queryByText(text)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(text)).not.toBeInTheDocument();
    }
  );
});

test('footer links to YouTube and WhatsApp', () => {
  renderAt(<Home />);
  expect(screen.getByLabelText('YouTube')).toHaveAttribute(
    'href',
    'https://youtube.com/@agrimonkindia'
  );
  expect(screen.getByRole('link', { name: '+91 86188 13122' })).toHaveAttribute(
    'href',
    'https://wa.me/918618813122'
  );
});

test('builds a WhatsApp chat link from a formatted number', () => {
  expect(whatsappUrl('+91 98765-43210')).toBe('https://wa.me/919876543210');
  expect(whatsappUrl('')).toBeNull();
});

test('Email Us button and footer email use the business address', () => {
  renderAt(<Home />);
  ['Email Us', 'agrimonkindia@gmail.com'].forEach((name) =>
    expect(screen.getByRole('link', { name })).toHaveAttribute(
      'href',
      'mailto:agrimonkindia@gmail.com'
    )
  );
});

test('WhatsApp button shows only when a number is set', () => {
  const { rerender } = render(<WhatsAppButton number="" />);
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  rerender(<WhatsAppButton number="919876543210" />);
  expect(screen.getByRole('link', { name: /whatsapp/i })).toHaveAttribute(
    'href',
    'https://wa.me/919876543210'
  );
});

test('clicking the same section link again scrolls to it again', () => {
  function Page() {
    useScrollToHash();
    return (
      <>
        <Link to="/#about">go</Link>
        <div id="about" />
      </>
    );
  }
  renderAt(<Page />);
  fireEvent.click(screen.getByText('go'));
  fireEvent.click(screen.getByText('go'));
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(2);
});

test('clicking Home while on the home page scrolls to the top', () => {
  renderAt(
    <>
      <ScrollToTop />
      <Link to="/">Home</Link>
    </>
  );
  window.scrollTo.mockClear();
  fireEvent.click(screen.getByText('Home'));
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
});

test('every consultation link opens WhatsApp with a pre-filled message in a new tab', () => {
  renderAt(<Home />);
  const links = [/book consultation/i, /get consultation/i, /^consultation$/i].map((name) =>
    screen.getByRole('link', { name })
  );
  links.forEach((link) => {
    expect(link).toHaveAttribute(
      'href',
      "https://wa.me/918618813122?text=Hi%20Agri%20Monk%20India%2C%20I%20would%20like%20to%20book%20a%20consultation."
    );
    expect(link).toHaveAttribute('target', '_blank');
  });
});
