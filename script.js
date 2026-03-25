let inp = document.createElement('input');
let btn = document.createElement('button');

btn.textContent = 'click';
document.body.append(inp);
document.body.append(btn);

btn.addEventListener('click', () => {
    let txt = inp.value;
    inp.value = '';
    btn.textContent = txt;
})
