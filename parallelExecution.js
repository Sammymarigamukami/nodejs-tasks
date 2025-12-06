async function loadData(){
    console.log("Loading data...");

    const productsURL = 'https://fakestoreapi.com/products';
    const categoriesURL = 'https://fakestoreapi.com/products/categories';
    const usersURL = 'https://fakestoreapi.com/users';

    // Initiate all fetch requests in parallel

    const [productsRes, categoriesRes, usersRes] = await Promise.all([
        fetch(productsURL),
        fetch(categoriesURL),
        fetch(usersURL)
    ]);

    // Await all responses to be converted to JSON in parallel
    const [products, categories, users] = await Promise.all([
        productsRes.json(),
        categoriesRes.json(),
        usersRes.json()
    ])
    console.log("Products:", products);
    console.log("Categories:", categories);
    console.log("Users:", users);
}
loadData();