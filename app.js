// header loading 
fetch("header.html")
.then(res => res.text())
.then(data => {
  document.getElementById("navbar").innerHTML = data;
});

// footer loading
fetch("footer.html")
.then(res => res.text())
.then(data => {
  document.getElementById("footer").innerHTML = data;
});





