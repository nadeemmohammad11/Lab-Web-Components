class SluInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || 'SLU';
    const description = this.getAttribute('description') || 'Description coming soon.';

    this.shadowRoot.innerHTML = `
      <style>
        h2 {
          margin-top: 0;
          color: #002147;
        }
        p {
          line-height: 1.6;
        }
      </style>
      <section>
        <h2>${title}</h2>
        <p>${description}</p>
      </section>
    `;
  }
}
customElements.define('slu-info', SluInfo);
