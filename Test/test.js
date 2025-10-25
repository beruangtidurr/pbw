class Button {
  constructor(label) {
    this.label = label
    this.count = 0;
  }

  click(){
    this.count++
    console.log(this.label, this.count)
  }

  clickArrow = () => {
    this.count++;
    console.log(this.label, this.count)
  }

  register (){
    const btn = {onclick: null}
    btn.onclick(this.click);
    const arrowBtn = {onclick: this.clickArrow};

    btn.onclick();
    arrowBtn.onclick();
    this.click();
  }
}

const b = new Button ("Save");
b.register;
