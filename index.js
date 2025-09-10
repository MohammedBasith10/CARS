function register(){
    const carDetails = {
        CarBrand:carbrand.value,
        Price:price.value,
        Key:key.value
    }
    console.log(carDetails);

    //store
    localStorage.setItem(carDetails.Key,JSON.stringify(carDetails))

    if(carDetails.CarBrand==""|| carDetails.Price==""|| carDetails.Key==""){
        alert("Please fill the form")
    }
    else{
        alert("Register successfull")
    }
    
   
 
}


        function retreive() {
            let searchKey =searchkey.value;
            let searchResult = document.getElementById('searchResult');

            if (localStorage.getItem(searchKey)) {
                let cars = JSON.parse(localStorage.getItem(searchKey));
                searchResult.innerHTML = `<div class="p-4 border rounded-lg bg-gray-50 dark:bg-gray-700 shadow">
            <p><strong>Car :</strong> ${cars.CarBrand}</p>
            <p><strong>Price:</strong> ${cars.Price}</p>
            <p><strong>Key:</strong> ${cars.Key}</p>
        </div>`;
            } else {
                searchResult.innerHTML = `<div class="p-4 border rounded-lg bg-gray-50 dark:bg-gray-700 shadow">
            <p><strong>Car Not Found</strong></p>
        </div>`;
            }
        }


                function remove() {
            let removeKey = removekey.value;
            let removeResult = document.getElementById('removeResult');

            if (localStorage.getItem(removeKey)) {
                localStorage.removeItem(removeKey);
                alert("Record deleted successfully");
                removeResult.innerHTML = `<div class="p-4 border rounded-lg bg-gray-50 dark:bg-gray-700 shadow">
                <p><strong>Record with key ${removeKey} deleted.</strong></p>
                </div>`;
            } else {
                removeResult.innerHTML = `<div class="p-4 border rounded-lg bg-gray-50 dark:bg-gray-700 shadow">
                <p><strong>No record found with that key</strong></p>`
                
            }
        }


                function removeAll() {
            localStorage.clear();
            alert("All records have been deleted");
            document.getElementById('removeAllResult').innerHTML = "";
        }



// function retreive(){
     



//     // let carKey = localStorage.getItem('key')
//     // if()
//     // console.log(carKey);
    
// }
