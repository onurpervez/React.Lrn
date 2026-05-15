var root = ReactDOM.createRoot(document.getElementById("root"));


var products=[
    {
    name: "IPhone 15",
    price: 50000,
    description: "iyi telefon",
    colors:["silver","red","white"]    
    },
    {
    name: "IPhone 16",
    price: 60000,
    description: "iyi telefon",
    colors:["silver","red","white"]    
    },
    {
    name: "IPhone 17",
    price: 70000,
    description: "iyi telefon",
    colors:["silver","red","white"]    
    },
]

var selectedProducts=[];

function selectProduct(event,p_name){
    console.log(event.target,p_name);
    if (!selectedProducts.includes(p_name)){
        selectedProducts.push(p_name);
    }
    
    renderApp();
}

function saveProduct(event){
    event.preventDefault();
    var p_name =event.target.elements.p_name.value;
    var p_price =event.target.elements.p_price.value;
    var product ={
        name:p_name,
        price: p_price
    }
    event.target.elements.p_name.value="";
    event.target.elements.p_price.value="";
    products.push(product)
    renderApp();
}

function renderApp(){
    var template = 
    <div>
        <h1 id="header">Ürün Listesi</h1>
        <h3>secilen urunler: {selectedProducts.length}</h3>

        <form onSubmit={saveProduct}>
            <input type="text" name="p_name" id="p_name" />
            <input type="text" name="p_price" id="p_price" />
            <button type="submit">Urun Ekle</button>
        </form>

        {
            products.map((product,index) =>(
        <div className="product-details" key={index}>
            {<h2> {product.name } </h2>}
            {product.price}
            <button type="button" id={index} onClick={(event)=>selectProduct(event,product.name)}>Ekle</button>
        </div>
            ))
        }

       
    </div>; 

root.render(template);
}

renderApp();

