class LoadingSpinner extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
  <link rel="stylesheet" href="./css/bootstrap.min.css">
            <style>
                .spinner-border {
                    display: none;
                    z-index: 9999;
                    position: fixed;
                    width: 2.5rem;
                    height: 2.5rem;
                    color: #f65828 !important;
                    top: 50%;
                    left: 50%;
                }


                
            </style>
            <div class="spinner-border text-warning" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        `;
    this.spinner = this.shadowRoot.querySelector(".spinner-border");
  }

  show() {
    this.spinner.style.display = "block";
  }

  hide() {
    setTimeout(() => {
      this.spinner.style.display = "none";
    }, 1500);
  }
  log() {
    alert("log");
  }
  connectedCallback() {
    // Initially hidden
    this.hide();
  }
}

customElements.define("loading-spinner", LoadingSpinner);
window.loadingSpinner = document.createElement("loading-spinner");
document.querySelector("#compliancedivform").appendChild(window.loadingSpinner);
