document.getElementById('pilihan1').onclick = function(){
	var nama=document.getElementById('name').value.trim();
	if(nama===""){
		nama="('Nama Harus diisi')";
	}
	var kelas=document.getElementById('kelas').value.trim();
	if(kelas===""){
		kelas="('Kelas Harus diisi')";
	}
	
	var ekstra ="";
	var radios =document.getElementsByName('ekstra');
	for( var i=0; i<radios.length; i++){
		if (radios[i].checked){
			ekstra=radios[i].value;
			break;
		}
	}
		if (ekstra===""){
			ekstra="(Ekstrakulikuler Belum diisi)";
		}
	
	var jadwal ="";
	var radios =document.getElementsByName('jadwal');
	for( var i=0; i<radios.length; i++){
		if (radios[i].checked){
			jadwal=radios[i].value;
			break;
		}
	}
		if (jadwal===""){
			jadwal="(Jadwal Belum diisi)";
		}
		
	var hasil = document.getElementById('hasil');
	hasil.innerText ="Nama: " + nama +"\nKelas: " + kelas +"\nEkstrakulikuler: " + ekstra +"\nJadwal: " + jadwal;
	hasil.style.display = "block";
	hasil.classList.add("hasil-sukses");
	};

	
document.getElementById('pilihan2').onclick = function(){

	document.getElementById('name').value = "";
	document.getElementById('kelas').value = "";

	var checks = document.getElementsByName('ekstra');
	for (var i = 0; i < checks.length; i++){
		checks[i].checked = false;
	}

	var radios = document.getElementsByName('jadwal');
	for (var i = 0; i < radios.length; i++){
		radios[i].checked = false;
	}
	hasil.innerText = "";
	hasil.style.display = "none";
	hasil.classList.remove("hasil-sukses");
	};

