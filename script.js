// عناصر الإنشاء والتعديل
let title = document.getElementById('Title');
let productInp = document.getElementById('Product');
let factInp = document.getElementById('Fact');
let codeInp = document.getElementById('Code');
let buyingPriceInp = document.getElementById('buyingPrice');
let priceInp = document.getElementById('Price');
let countInp = document.getElementById('Count');
let createBtn = document.getElementById('CreateBtn');
let ubdateBtn = document.getElementById('UbdateBtn');

// عناصر البحث
let searchBox = document.getElementById('SearchBox');
let searchInp = document.getElementById('SearchInp');
let productSearchBtn = document.getElementById('ProductSearch');
let factSearchBtn = document.getElementById('FactSearch');
let codeSearchBtn = document.getElementById('CodeSearch');

// عناصر العرض في الجدول
let deleteAllBtn = document.getElementById('DeleteAll');
let tbody = document.getElementById('tbody');
let total1 = document.getElementById('totalBuyingPrice');
let total2 = document.getElementById('totalPrice');
let total3 = document.getElementById('totalProfit');

// جميع المتغيرات العامة في المشروع
let data = [];
let inpsValue = false;
let table = '';
let disabledTable = '';
let searchTable = '';
let total1Value = 0;
let total2Value = 0;
let total3Value = 0;
let theKey = -1;
let searshMode = 'code';

// إعادة القيمة الافتراضية للمتغيرات
function resetValues() {
  table = '';
  disabledTable = ''
  searchTable = '';
  total1Value = 0;
  total2Value = 0;
  total3Value = 0;
}

// دالة كود صفحة ال HTML
function html(type, i) {
  if (type == 'normal') {
    return `
      <tr id="tr${i}">
      <td>${i + 1}</td>
      <td>${data[i].product}</td>
      <td>${data[i].fact}</td>
      <td>${data[i].code}</td>
      <td>${data[i].buyingPrice}</td>
      <td>${data[i].price}</td>
      <td>${data[i].count}</td>
      
      <td><button class="btn"
      data-key = "${i}"
      onclick = "deleteOneProduct(this.dataset.key)">
      DELETE
      </button></td>
      
      <td><button class="btn"
      data-key = "${i}"
      onclick = "deleteAllProduct(this.dataset.key)">
      DELETE ALL
      </button></td>
      
      <td><button class="btn"
      data-key = "${i}"
      onclick = "ubdateProduct(this.dataset.key)">
      UBDATE
      </button></td>
      </tr>`;
  }
  else {
    return `
          <tr id="tr${i}">
          <td>${i + 1}</td>
          <td>${data[i].product}</td>
          <td>${data[i].fact}</td>
          <td>${data[i].code}</td>
          <td>${data[i].buyingPrice}</td>
          <td>${data[i].price}</td>
          <td>${data[i].count}</td>
          <td><button class="btn">DELETE</button></td>
          <td><button class="btn">DELETE ALL</button></td>
          <td><button class="btn">UBDATE</button></td>
          </tr>`
  }
}

// دالة أحداث تحميل الصفحة
function onReload() {
  resetValues()
  if (localStorage.data != undefined) {
    data = JSON.parse(localStorage.data);
  }
  read();
  if (data.length > 0) {
    deleteAllBtn.hidden = false;
  }
  else {
    deleteAllBtn.hidden = true;
  }
}
onReload();

// الحصول على بيانات نظيفة في المتغير inpValue
function inpsValueChick() {
  if (productInp.value != '' &&
    factInp.value != '' &&
    codeInp.value != '' &&
    buyingPriceInp.value >= 0 &&
    priceInp.value > 0 &&
    countInp.value > 0) {
    inpsValue = true;
  }
  else {
    inpsValue = false;
  }
}

// دالة تفريغ حقول الإدخال
function resetInps() {
  productInp.value = '';
  factInp.value = '';
  codeInp.value = '';
  buyingPriceInp.value = '';
  priceInp.value = '';
  countInp.value = '';
}

// دالة إنشاء العناصر (كبيانات)
function create() {
  inpsValueChick();
  if (inpsValue == true) {
    deleteAllBtn.hidden = false;
    let product = {
      product: productInp.value,
      fact: factInp.value,
      code: Number(codeInp.value),
      buyingPrice: Number(buyingPriceInp.value),
      price: Number(priceInp.value),
      count: Number(countInp.value),
    }
    data.push(product);
    localStorage.data = JSON.stringify(data);
    inpsValue == false;
    resetInps();
    read();
  }
}
createBtn.addEventListener('click', create);

// دالة عرض المنتج في الجدول
function read() {
  resetValues();
  
  // عرض عناصر جسم الجدول
  function tbodyRead() {
    for (let i = 0; i < data.length; i++) {
      table += html('normal', i);
    }
    tbody.innerHTML = table;
  }
  
  // عرض عناصر قدم الجدول
  function tfootRead() {
    for (let i = 0; i < data.length; i++) {
      total1Value += data[i].buyingPrice * data[i].count;
      total2Value += data[i].price * data[i].count;
      total3Value = total2Value - total1Value;
    }
    total1.innerHTML = total1Value;
    total2.innerHTML = total2Value;
    total3.innerHTML = total3Value;
  }
  
  tbodyRead();
  tfootRead();
}

// عرض المنتجات بأزرار معطلة أثناء وضعي التعظيل والبحث
function disabledRead() {
  resetValues();
  deleteAllBtn.hidden = true;
  for (let i = 0; i < data.length; i++) {
    disabledTable += html('dis', i);
  }
  tbody.innerHTML = disabledTable;
}

// زر حذف كل العناصر
function deleteAll() {
  data = [];
  localStorage.clear();
  onReload();
}
deleteAllBtn.addEventListener('click', deleteAll);

// دالة حذف منتج واحد
function deleteOneProduct (key) {
  data[key].count--;
  if (data[key].count == 0) {
    data.splice(key, 1);
  }
  localStorage.data = JSON.stringify(data);
  onReload();
}

// دالة حف منتج كامل
function deleteAllProduct(key) {
  data.splice(key, 1);
  localStorage.data = JSON.stringify(data);
  onReload();
}

// دالة تعديل منتج
function ubdateProduct (key) {
  disabledRead();
  searchBox.hidden = true;
  theKey = key;
  title.innerHTML = 'Ubdate Product';
  productInp.value = data[key].product;
  factInp.value = data[key].fact;
  codeInp.value = data[key].code;
  buyingPriceInp.value = data[key].buyingPrice;
  priceInp.value = data[key].price;
  countInp.value = data[key].count;
  ubdateBtn.hidden = false;
  createBtn.hidden = true;
  searchBox.hidden = true;
}

function ubdateProductDone(key) {
  key = theKey;
  inpsValueChick();
  if (inpsValue == true) {
    data[key].product = productInp.value;
    data[key].fact = factInp.value;
    data[key].code = codeInp.value;
    data[key].buyingPrice = buyingPriceInp.value;
    data[key].price = priceInp.value;
    data[key].count = countInp.value;
    localStorage.data = JSON.stringify(data);
    resetInps();
    onReload();
    title.innerHTML = 'Create Product';
    ubdateBtn.hidden = true;
    createBtn.hidden = false;
    searchBox.hidden = false;
  }
}
ubdateBtn.addEventListener('click', ubdateProductDone);

// تحديد نوع البحث
function searshModeFunction() {
  searshMode = this.dataset.mode;
}
productSearchBtn.addEventListener('click', searshModeFunction);
factSearchBtn.addEventListener('click', searshModeFunction);
codeSearchBtn.addEventListener('click', searshModeFunction);

// دالة البحث
function search() {
  if (searchInp.value == '') {
    onReload();
  }
  else {
    resetValues();
    if (searshMode == 'product') {
      for (let i = 0; i < data.length; i++) {
        if (data[i].product.includes(this.value) == true) {
          searchTable += html('dis', i);
        }
      }
    }
    else if (searshMode == 'fact') {
      for (let i = 0; i < data.length; i++) {
        if (data[i].fact.includes(this.value) == true) {
          searchTable += html('dis', i);
        }
      }
    }
    else {
      for (let i = 0; i < data.length; i++) {
        if (String(data[i].code).includes(this.value) == true) {
          searchTable += html('dis', i);
        }
      }
    }
    tbody.innerHTML = searchTable;
  }
}
searchInp.addEventListener('input', search);