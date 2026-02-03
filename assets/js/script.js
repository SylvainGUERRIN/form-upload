const uploadForm = document.getElementById("uploadForm")
const imageInput = document.getElementById("imageInput")
const gallery = document.getElementById("gallery")

imageInput.addEventListener("change", function(event){
    const file = imageInput.files[0]
    console.log(file);
    
    const acceptedTypes = ['image/jpeg', 'image/png']

    if(!acceptedTypes.includes(file.type)){
        alert("Erreur : seuls les formats JPG et PNG sont acceptés.")
        uploadForm.reset()
        return
    }

    const reader = new FileReader()

    reader.onload = function(event){
        const img = document.createElement('img')
        img.src = event.target.result
        img.classList.add('thumbnail')

        gallery.appendChild(img)

        uploadForm.reset()
    }
    reader.readAsDataURL(file)
})