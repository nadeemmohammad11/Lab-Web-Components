class AppHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        h1 {
          margin: 0;
          font-size: 1.8rem;
        }
      </style>
      <header>
        <h1>Saint Louis University</h1>
      </header>
    `;
  }
}
customElements.define('app-header', AppHeader);
