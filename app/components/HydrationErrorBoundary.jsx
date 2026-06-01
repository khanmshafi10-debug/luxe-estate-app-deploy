'use client';

import { Component } from 'react';

export default class HydrationErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { crashed: false };
  }

  static getDerivedStateFromError(error) {
    const msg = error?.message || '';
    /* Catch the removeChild / hydration family of errors and reload silently */
    if (
      msg.includes('removeChild') ||
      msg.includes('insertBefore') ||
      msg.includes('Hydration') ||
      msg.includes('hydrat') ||
      msg.includes('did not match')
    ) {
      if (typeof window !== 'undefined') {
        /* Reload once — clears the extension-injected DOM and starts fresh */
        const reloaded = sessionStorage.getItem('_heb_reloaded');
        if (!reloaded) {
          sessionStorage.setItem('_heb_reloaded', '1');
          window.location.reload();
        }
      }
    }
    return { crashed: true };
  }

  componentDidCatch(error) {
    /* Clear the reload flag after 5 seconds so future real errors still show */
    setTimeout(() => {
      try { sessionStorage.removeItem('_heb_reloaded'); } catch {}
    }, 5000);
  }

  render() {
    if (this.state.crashed) return null;
    return this.props.children;
  }
}
