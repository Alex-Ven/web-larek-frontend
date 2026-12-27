interface ILoader {
  show(): void;
  hide(): void;
}

export class Loader implements ILoader {
  private loaderElement: HTMLElement;

  constructor() {
      this.loaderElement = document.createElement('div');
      this.loaderElement.className = 'loader';

      const spinner = document.createElement('div');
      spinner.className = 'spinner';

      this.loaderElement.appendChild(spinner);
  }

  public show() {
      document.body.appendChild(this.loaderElement);
  }

  public hide() {
      if (this.loaderElement.parentNode) {
          this.loaderElement.parentNode.removeChild(this.loaderElement);
      }
  }
}