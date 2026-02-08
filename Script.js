async function login(){
    try{
        let name = document.getElementById('name').value;
        let pass = document.getElementById('password').value;
        let email = document.getElementById('email').value;
        let phone = document.getElementById('Number').value;

        const res = await fetch("http://localhost:5000/api/login", {
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: pass,
                phone: phone
            })
        });

        const data = await res.json();
        console.log(data);

    } catch(error){
        console.error("Login error:", error);
    }
}
