const api = "http://localhost:5000/reviews"

let allReviews=[]

async function fetchReviews(){
    const res = await fetch(api)
    const data = await res.json()

    allReviews=data;

    let output="";
    data.reverse().forEach(item=>{

        output += `
        <div class="review-card">
        <h3>${item.name}</h3>
        <p>${item.message}</p>

        <button class="edit-btn" onclick="editReview(${item.id})">Edit</button>
        <button class="delete-btn" onclick = "deleteReview(${item.id})">Delete</button>

          </div>`

    })

    document.getElementById("review").innerHTML = output

}

async function saveReview(){
    const id =document.getElementById("reviewId").value ;
    const name = document.getElementById("name").value ;
    const message = document.getElementById("message").value; 

    if(name===""){
        alert(" Fill all fileds")
        return;
    }

    if(id==""){
        await fetch(api,{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify({name,message})
        })
    }else{
        await fetch (`${api}/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({name,message})
        })
    }
    clearFrom()
    fetchReviews()
}
function editReview(id){
    const item = allReviews.find(x=>x.id==id);

    document.getElementById("reviewId").value=item.id;
    document.getElementById("name").value=item.name;
    document.getElementById("message").value=item.message;
}

 async function deleteReview(id){
        await fetch(`${api}/${id}`,{
        method:"DELETE"
    })
    fetchReviews();
}

function clearFrom(){
    document.getElementById("reviewId").value=""
    document.getElementById("name").value=""
    document.getElementById("message").value=""
}
fetchReviews();


