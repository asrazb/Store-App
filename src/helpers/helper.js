//shorten text of products
const shortenText = (text) => {
    return text.split(" ").slice(0, 3).join(" ");
}

//filter products by input search
const searchProducts = (products, search) => {
    if (!search) return products;
    const searchProducts = products.filter(p =>
        p.title.toLowerCase().includes(search));
    return searchProducts;
}

//filter products by category
const filteredProducts = (products, category) => {
    if (!category) return products;
    const filteredProducts = products.filter(p => p.category === category);
    return filteredProducts;
}

//check if category and search should be added to our query param
const createQueryObject = (currentQuery, newQuery) => {
    if (newQuery.category === "all") {
        // object currentQuery = category,search => remove category
        //get category and then give me the rest
        const { category, ...rest } = currentQuery;
        return rest;
    }
    if (newQuery.search === "") {
        const { search, ...rest } = currentQuery;
        return rest;
    }

    //return both their values and if anything had changed in newQuery in comparison with currentQuery => return update and new value
    return { ...currentQuery, ...newQuery }
}

//if there are params when reloading the page => get the params and add them to quey => filter product by query
const getInitialQuery = (searchParams) => {
    const query = {};
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    if (category) query.category = category;
    if (search) query.search = search;

    return query;
}

export { shortenText, searchProducts, filteredProducts, createQueryObject, getInitialQuery };