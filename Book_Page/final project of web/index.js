//confirm("اسف معرفتش اعملها فى صفحتيين ")
let currentId = 0

function getrow() {
    let title = document.getElementById("title").value
    let data = document.getElementById("data").value
    if (title && data) {
        addRow(title, data)
    } else {
        alert(" Error Please Try Again Correctly")
    }
}

function addRow(title, data) {
    let table = document.querySelector("#Table tbody")
    let row = document.createElement("tr")

    let idCul = document.createElement("td")
    idCul.innerText = currentId++

    let titleCul = document.createElement("td")
    let titleInput = document.createElement("input")
    titleInput.type = "text"
    titleInput.value = title
    titleInput.disabled = true
    titleCul.appendChild(titleInput)

    let dataCul = document.createElement("td")
    let dataInput = document.createElement("input")
    dataInput.type = "text"
    dataInput.value = data
    dataInput.disabled = true
    dataCul.appendChild(dataInput)

    let controlCul = document.createElement("td")
    let editBtn = document.createElement("button")
    editBtn.innerText = "Edit"
    let editing = false
    editBtn.onclick = function() {
         editing = true
         titleInput.disabled = false
         dataInput.disabled = false
        if (editing) {
          title = titleInput.value
          data = dataInput.value
         }
}

    let delBtn = document.createElement("button")
    delBtn.innerText = "Delete"
    delBtn.onclick = function() {
        row.remove()
      }

    controlCul.appendChild(editBtn)
    controlCul.appendChild(delBtn)

    row.appendChild(idCul)
    row.appendChild(titleCul)
    row.appendChild(dataCul)
    row.appendChild(controlCul)

    table.appendChild(row)
}

 function loadFromAPI() {
      fetch('https://www.googleapis.com/books/v1/volumes?q=javascript')
        .then(res => res.json())
        .then(data => {
          data.items.slice(0, 10).forEach(book => {
            let title = book.volumeInfo.title || "No Title"
            let desc = book.volumeInfo.description || "No Description"
            addRow(title, desc)
          })
        })
        .catch(err => {
          alert("Error loading API data")
          console.log(err)
        })
    }