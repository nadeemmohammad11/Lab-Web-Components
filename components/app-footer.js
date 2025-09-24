class AppFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          font-size: 0.9rem;
        }
      </style>
      <footer>
        Contact us at <a href="mailto:info@slu.edu" style="color:white;">info@slu.edu</a> | &copy; 2025 Saint Louis University
      </footer>
    `;
  }
}
customElements.define('app-footer', AppFooter);
