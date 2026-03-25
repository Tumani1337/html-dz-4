let h1 = document.createElement('h1');
h1.textContent = 'N1';
document.body.append(h1);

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
///////////
let h2 = document.createElement('h1');
h2.textContent = 'N2';
document.body.append(h2);

let list = document.createElement('ol');
let btn2 = document.createElement('button');
let btn21 = document.createElement('button');

document.body.append(list);
document.body.append(btn2);
document.body.append(btn21);

btn2.textContent = 'click';
btn21.textContent = 'click';

for (let i = 0; i < 6; i++) {
    let elem = document.createElement('li');
    elem.textContent = i+1;
    list.append(elem);
}

btn2.addEventListener('click', () => {
    list.classList.add('t21');
})
btn21.addEventListener('click', () => {
    list.classList.add('t22');
})
/////////////
let h3 = document.createElement('h1');
h3.textContent = 'N3';
document.body.append(h3);

let inp2 = document.createElement('input');
let btn3 = document.createElement('button');

btn3.textContent = 'click';
document.body.append(inp2);
document.body.append(btn3);

btn3.addEventListener('click', () => {
    let num = inp2.value;
    inp2.value = '';
    if (num === '') {
        alert('Введите значение');
        return;
    }
    if (isNaN(num)) {
        alert('Введите чтсло');
        return;
    }
    alert(`Квадрат числа ${num} = ${num*num}`);

})
//////////////
let h4 = document.createElement('h1');
h4.textContent = 'N4';
document.body.append(h4);

let inp3 = document.createElement('input');
let inp31 = document.createElement('input');
let btn4 = document.createElement('button');

btn4.textContent = 'click';
document.body.append(inp3);
document.body.append(inp31);
document.body.append(btn4);

btn4.addEventListener('click', () => {
    let txt2 = inp3.value
    inp3.value = inp31.value;
    inp31.value = txt2;
})
////////////////
let h5 = document.createElement('h1');
h5.textContent = 'N5';
document.body.append(h5);

let inp4 = document.createElement('input');
let btn5 = document.createElement('button');
let btn52 = document.createElement('button');
btn5.textContent = 'click';
btn52.textContent = 'click';

document.body.append(btn5);
document.body.append(btn52);
document.body.append(inp4);

btn5.addEventListener('click', () => {
    inp4.disabled = true;
})

btn52.addEventListener('click', () => {
    inp4.disabled = false;
})
////////////////////////
let h6 = document.createElement('h1');
h6.textContent = 'N6';
document.body.append(h6);

let square = document.createElement('div');
square.classList.add('square');

document.body.append(square);
let txt3 = document.createElement('p');
txt3.textContent = 'наведено';

square.addEventListener('mouseenter', () => {
    square.append(txt3);
})
square.addEventListener('mouseout', () =>{
    square.remove(txt3);
    document.body.append(square);
})

///////////////////////////
let h7 = document.createElement('h1');
h7.textContent = 'N7';
document.body.append(h7);

let btn_img = document.createElement('button');
let imgg = document.createElement('img');

btn_img.textContent = 'click';
imgg.src = 'second-sec1.jpg';
document.body.append(imgg);
document.body.append(btn_img);

btn_img.addEventListener('click', () => {
    imgg.src = 'second-sec2.jpg';   
})
//////////////////
let h8 = document.createElement('h1');
h8.textContent = 'N8';
document.body.append(h8);

let list2 = document.createElement('ul');
let btn_list = document.createElement('button');
btn_list.textContent = 'click'

document.body.append(list2);
document.body.append(btn_list);

btn_list.addEventListener('click', () => {
    let elemnt = document.createElement('li');
    elemnt.textContent = 'Text'
    list2.appendChild(elemnt);
})
////////////////
let h9 = document.createElement('h1');
h9.textContent = 'N9';
document.body.append(h9);

let Cont = document.createElement('div');
let Btn2 = document.createElement('button');
Btn2.textContent = '+';

document.body.appendChild(Cont);
document.body.appendChild(Btn2);

let firstInp = document.createElement('input');

Cont.appendChild(firstInp);

Btn2.addEventListener('click', () => {
    let newInp = document.createElement('input');

    let lastInp = Cont.querySelector('input:last-child');
    if (lastInp) {
        lastInp.insertAdjacentElement('afterend', newInp);
    }
});
//////////////
let h10 = document.createElement('h1');
h10.textContent = 'N10';
document.body.appendChild(h10);

let ol = document.createElement('ol');
let deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Стереть';

document.body.appendChild(ol);
document.body.appendChild(deleteBtn);

for (let i = 1; i <= 5; i++) {
    let li = document.createElement('li');
    li.textContent = `Элемент ${i}`;
    ol.appendChild(li);
}

deleteBtn.addEventListener('click', () => {
    let lastItem = ol.lastElementChild;
    if (lastItem) {
        lastItem.remove();
    }
});


////////////////
let h11 = document.createElement('h1');
h11.textContent = 'N11';
document.body.appendChild(h11);

let ul2 = document.createElement('ul');
document.body.appendChild(ul2);

for (let i = 1; i <= 6; i++) {
    let li = document.createElement('li');
    li.textContent = `Пункт ${i}`;
    
    li.addEventListener('click', function() {
        this.remove();
    });
    
    ul2.appendChild(li);
}