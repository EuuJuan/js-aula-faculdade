/*let name = document.querySelector("#exampleInputName").value;
let gender = document.querySelector('input[type=radio]:checked').value;
let birth = document.querySelector("#exampleInputBirth").value;
let country = document.querySelector("#exampleInputCountry").value;
let email = document.querySelector("#exampleInputEmail1").value;
let password = document.querySelector("#exampleInputPassword1").value;
//let photo = document.querySelector("#exampleInputFile").value;
let admin = document.querySelector('#exampleInputAdmin').checked;
let button = document.querySelector('#save');
let json = {
    name,
    gender,
    birth,
    country,
    email,
    password,
    //photo,
    admin
}
//Get: CONSULTA
//Post: INSERÇÃO - por de baixo dos panos
document.querySelector('#form-user-create').reset();
console.log(json);
*/

let formEl = document.querySelector('#form-user-create');
let fields = document.querySelectorAll('#form-user-create [name]');

document.querySelector('#save').addEventListener('click', (event)=>{
    event.preventDefault();

    let json = {};

    fields.forEach(function(field, index){
        if(field.name == "gender"){
        if(field.checked){
            json[field.name] = field.value;
        }
        }else if(field.name == 'admin'){
            if(field.checked){
                json[field.name] = "Sim";
            }else{
                json[field.name] = "Não";
            }
        }
        else{
            json[field.name] = field.value;
        }
    });
    console.log(json);
    getPhoto(formEl).then((photo) => {
        json.photo = photo;

        addLine(json);
    });
    
    formEl.reset();
});

function addLine(json){
    let tr = document.createElement('tr');
    tr.innerHTML = `
     <td>
      <img src="${json.photo||'https://conteudo.imguol.com.br/c/noticias/95/2023/01/23/esconda-a-dor-harold-1674485002384_v2_450x450.png'}" alt="Imagem do Usuário" class="img-sm img-circle">
     </td>
     <td>${json.name}</td>
     <td>${json.email}</td>
     <td>${json.admin}</td>
     <td>${new Date().toLocaleDateString()}</td>
     <td>
        <button type="button"
         class = "btn btn-primary btn-edit btn-xs bnt-flat">
         Editar
        </button>
        <button type ="button"
         class= "btn btn-danger btn-delete btn-xs btn-flat">
         Excluir
        </button>
     </td>
     `;
    //no new Date() pode ser assim: new Date().toLocaleDateString() - isso para pegar data e hora local!!
    document.querySelector('#table-users').appendChild(tr);
}

function getPhoto(formEl){
    return new Promise((resolve, reject) =>{
        let fileReader = new FileReader();
        let elements = [...formEl.elements].filter(item =>{
            if(item.name === 'photo'){
                return item;
            }
        });
        let file = elements[0].files[0];
        fileReader.onload = () =>{
            resolve(fileReader.result);
        }
        fileReader.onerror = (e) =>{
            reject(e);
        }
        
        if(file){
            fileReader.readAsDataURL(file);
        }else{
            resolve('https://conteudo.imguol.com.br/c/noticias/95/2023/01/23/esconda-a-dor-harold-1674485002384_v2_450x450.png');
        }
    });
}
