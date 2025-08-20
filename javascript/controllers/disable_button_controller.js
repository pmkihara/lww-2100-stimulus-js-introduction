import { Controller } from '@hotwired/stimulus';

// conecta no elemento que tem o data-controller="disable-button"
export default class extends Controller {
  static targets = ['button', 'link'];

  static values = {
    text: String,
    originalText: String
  };

  connect() {
    // roda quando o elemento for renderizado
  }

  disable() {
    this.buttonTarget.classList.remove('btn-primary');
    this.buttonTarget.classList.add('btn-danger');
    this.buttonTarget.disabled = true;
    this.buttonTarget.innerText = this.textValue;
    this.linkTarget.classList.remove('d-none');
  }

  reset() {
    this.buttonTarget.classList.add("btn-primary");
    this.buttonTarget.classList.remove("btn-danger");
    this.buttonTarget.disabled = false;
    this.buttonTarget.innerText = this.originalTextValue;
    this.linkTarget.classList.add("d-none");
  }
}
