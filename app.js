
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
      tab.addEventListener('click', function (e) {
        e.preventDefault();

        // Remove active from all tabs and content
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        // Activate clicked tab and matching content
        this.classList.add('active');
        var targetId = this.getAttribute('data-tab');
        document.getElementById(targetId).classList.add('active');
      });
    });
  
  
// todoapp
    var content = document.querySelector("#content");
    var addBtn = document.querySelector("#addBtn");
    var todo = document.querySelector(".todo-list");

    addBtn.addEventListener("click", function () {
      if (content.value !== "") {
        var list = document.createElement("li");
        var span = document.createElement("span");
        var delet = document.createElement("button");
        list.classList.add("new");  
      
        span.textContent = content.value;
        span.style.flex = "1";
        span.style.cursor = "pointer";

        delet.textContent = "Delete";
        delet.classList.add("delete-btn");

        list.appendChild(span);
        list.appendChild(delet);
        todo.appendChild(list);
        list.classList.remove("new")
        content.value = "";
      }
    });

    content.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        addBtn.click();
      }
    });

    todo.addEventListener("click", function (e) {
      if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
      }
      if (e.target.tagName === "SPAN") {
        e.target.classList.toggle("strike");
      }
    });
//   image slider

    var slider = document.getElementById('slider-image');
    var totalSlides = slider.children.length;
    var currentSlide = 0;

    function moveSlide(direction) {
      currentSlide += direction;
      if (currentSlide < 0) currentSlide = totalSlides - 1;
      if (currentSlide >= totalSlides) currentSlide = 0;
      slider.style.transform = `translateY(-${currentSlide * 700}px)`;
      slider.style.transition = "all 0.5s ease-in"
    }
    // color picker
        var container = document.querySelector(".container");
    var overlay = document.getElementById("overlay");
var toast = document.getElementById("toast");
    var messages = [
      "Color vibes well!",
      "Perfect shade!",
      "Color explosion!",
      "Isn’t this lovely?",
      "That's bold!",
      "Vibrant & lively!",
      "So aesthetic!",
      "Feels like summer!",
      "Mood changer!",
      "Eye candy!"
    ];
function refreshColorPicker() {
  var containers = document.getElementById('color-container');


  // Optional: you can regenerate structure or just reset inputs
  containers.innerHTML = `
    <button class="refresh-btn"  onclick="refreshColorPicker()" style="margin-bottom: 10px;">🔄 Refresh</button>
    <div class="overlay" id="overlay"></div>
    <div class="toast" id="toast">Copied!</div>
  
  `;

    var container = document.querySelector(".container");
    var overlay = document.getElementById("overlay");
var toast = document.getElementById("toast");
    var messages = [
      "Color vibes well!",
      "Perfect shade!",
      "Color explosion!",
      "Isn’t this lovely?",
      "That's bold!",
      "Vibrant & lively!",
      "So aesthetic!",
      "Feels like summer!",
      "Mood changer!",
      "Eye candy!"
    ];
     function toHex(value) {
      return value.toString(16).padStart(2, '0');
    }
 function showToast(text) {
      toast.textContent = text;
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 1500);
    }

    function copyToClipboard(text) {
      navigator.clipboard.writeText(text).then(() => {
        showToast("Copied!");
      });
    }
    for (let i = 0; i < 18; i++) {
      var box = document.createElement("div");
      box.classList.add("box");

      // Generate RGB values
      var r = Math.floor(Math.random() * 256);
      var g = Math.floor(Math.random() * 256);
      var b = Math.floor(Math.random() * 256);

      var hexColor = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

      box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      box.textContent= hexColor;
      container.appendChild(box);

      box.addEventListener("click", function (e) {
        var message = messages[Math.floor(Math.random() * messages.length)];
        overlay.innerHTML = `${message}<div class="hex">${e.target.textContent}</div>`;
        overlay.style.backgroundColor = e.target.style.backgroundColor;
        overlay.style.transform = "scale(1)";
        setTimeout(() => {
          overlay.style.transform = "scale(0)";
        }, 2000);

     copyToClipboard(e.target.textContent);

  });
}
} 
    // Function to convert a number to two-digit hex
    function toHex(value) {
      return value.toString(16).padStart(2, '0');
    }
 function showToast(text) {
      toast.textContent = text;
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 1500);
    }

    function copyToClipboard(text) {
      navigator.clipboard.writeText(text).then(() => {
        showToast("Copied!");
      });
    }
    for (let i = 0; i < 18; i++) {
      var box = document.createElement("div");
      box.classList.add("box");

      // Generate RGB values
      var r = Math.floor(Math.random() * 256);
      var g = Math.floor(Math.random() * 256);
      var b = Math.floor(Math.random() * 256);

      var hexColor = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

      box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      box.textContent= hexColor;
      container.appendChild(box);

      box.addEventListener("click", function (e) {
        var message = messages[Math.floor(Math.random() * messages.length)];
        overlay.innerHTML = `${message}<div class="hex">${e.target.textContent}</div>`;
        overlay.style.backgroundColor = e.target.style.backgroundColor;
        overlay.style.transform = "scale(1)";
        setTimeout(() => {
          overlay.style.transform = "scale(0)";
        }, 2000);

     copyToClipboard(e.target.textContent);

  });
}
    //   notes App
      var addBtn = document.querySelector(".add-btn");
  var notesContainer= document.querySelector(".notes-container")
    var note=document.createElement("div");
    var deleteBtn = document.createElement("button");
    var textArea = document.createElement("textarea");
  addBtn.addEventListener("click",function(){
     note=document.createElement("div");
     deleteBtn = document.createElement("button");
     textArea = document.createElement("textarea");
    note.classList.add("note");
    deleteBtn.classList.add("delete-btn");
    textArea.classList.add("note-textarea");
    notesContainer.appendChild(note);
    note.appendChild(textArea);
    note.appendChild(deleteBtn);
    deleteBtn.textContent="X"  ;
    textArea.placeholder= "Write your note...";
  })
  notesContainer.addEventListener("click", function(e){
    if(e.target.classList=="delete-btn"){
           e.target.parentElement.remove();
    }
  })

//   gallery 
  var gcontainer = document.querySelector(".gallerycontainer");
        var goverlay =document.querySelector(".galleryoverlay");
        var gclosebtn = document.querySelector(".gallerycontainer button");
        for(var i=0 ;i<18;i++){
            var gbox=document.createElement("div");
            gbox.classList.add("gallerybox");
            gcontainer.appendChild(gbox);
           var randomId = Math.floor(Math.random() * 30) + i;
gbox.style.background = `url(https://picsum.photos/id/${randomId}/1200/1300)`;

            gbox.addEventListener("click", function(e){
           
              goverlay.style.transform = "scale(1)";
              goverlay.style.background = e.target.style.background;

              // setTimeout(() => {
              //    overlay.style.transform = "scale(0)";
              // },2000);
            })
        }
        gclosebtn.addEventListener("click", function(){
           goverlay.style.transform = "scale(0)";
        })

        // accordian
   var headers = document.querySelectorAll('.accordion-header');

  for (var i = 0; i < headers.length; i++) {
    headers[i].addEventListener('click', function() {
      var item = this.parentElement;
      var items = document.querySelectorAll('.accordion-item');

      for (var j = 0; j < items.length; j++) {
        items[j].classList.remove('active');
      }

      item.classList.add('active');
   
    });
  }