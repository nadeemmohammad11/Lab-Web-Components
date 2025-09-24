class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const name = this.getAttribute('name') || 'Unknown';
    const role = this.getAttribute('role') || 'Role';
    const imgSrc = this.getAttribute('img-src') || '';

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 0 8px rgba(0,0,0,0.1);
          padding: 1rem;
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        img {
          width: 64px;
          height: 64px;
          border-radius: 50%;
        }
        .info {
          display: flex;
          flex-direction: column;
        }
        .name {
          font-weight: bold;
        }
      </style>
      <div class="card">
        <img src="${imgSrc}" alt="${name}" />
        <div class="info">
          <div class="name">${name}</div>
          <div class="role">${role}</div>
        </div>
      </div>
    `;
  }
}

customElements.define('user-card', UserCard);
