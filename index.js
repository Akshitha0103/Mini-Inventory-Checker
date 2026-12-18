
const fs = require("fs/promises");
async function getProducts() {
    const data = await fs.readFile("products.json", "utf-8");

    const products = JSON.parse(data);

    return products;

}

// getProducts();



function checkStock(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const stockData = {
                "Biriyani": 10,
                "Cake": 3,
                "Pasta": 4,
                "Meals": 29,
                "Gulab Jamun": 5
            };

            if (!(productId in stockData)) {
                reject(new Error("Invalid Product ID"));
            } else {
                resolve(stockData[productId]);
            }
        }, 1000);
    });
}



async function main() {
    try {
        const products = await getProducts();


        //Sequentail 

        console.time("Sequential");

        for (const p of products) {
            const stock = await checkStock(p.name);
            console.log("Sequential stock results:", stock);
        }

        console.timeEnd("Sequential");

        //Parallel

        console.time("Parallel");

        const result = await Promise.all(
            products.map(p => checkStock(p.name))
        );

        console.log("Parallel stock results:", result);

        console.timeEnd("Parallel");

    }catch (error){
        console.log("Something went wrong");
        console.log("Error:", error.message);
    }
   
}
main();