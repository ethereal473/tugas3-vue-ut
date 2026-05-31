Vue.component(

'do-tracking',

{

props:[

'tracking',
'paket',
'pengirimanList'

],

data(){

return{

keyword:'',

selectedPaket:'',

form:{

nim:'',
nama:'',
ekspedisi:'',
tanggalKirim:'',
paket:'',
total:0

},

progressText:''

}

},

watch:{

selectedPaket(newValue){

const paketDipilih =

this.paket.find(

item=>

item.kode===newValue

);

if(paketDipilih){

this.form.total =
paketDipilih.harga;

this.form.paket =
paketDipilih.kode;

}

}

},

computed:{

filteredTracking(){

if(!this.keyword){

return this.tracking;

}

return this.tracking.filter(

item=>{

const doNumber =
Object.keys(item)[0];

const data =
item[doNumber];

return(

doNumber
.toLowerCase()
.includes(
this.keyword
.toLowerCase()
)

||

data.nim
.includes(
this.keyword
)

);

}

);

},

selectedPaketDetail(){

return this.paket.find(

item=>

item.kode===
this.selectedPaket

);

}

},

methods:{

formatRupiah(value){

return new Intl
.NumberFormat(

'id-ID',

{

style:'currency',
currency:'IDR'

}

)
.format(value);

},

formatTanggal(tanggal){

if(!tanggal)
return '';

return new Date(
tanggal
)
.toLocaleDateString(

'id-ID',

{

day:'numeric',
month:'long',
year:'numeric'

}

);

},

generateDONumber(){

const tahun =
new Date()
.getFullYear();

const sequence =
String(

this.tracking.length+1

)
.padStart(
4,
'0'
);

return `DO${tahun}-${sequence}`;

},

searchDO(){

},

resetSearch(){

this.keyword='';

},

saveDO(){

if(

!this.form.nim ||

!this.form.nama ||

!this.form.ekspedisi ||

!this.selectedPaket

){

alert(
'Lengkapi data terlebih dahulu'
);

return;

}

const nomorDO =
this.generateDONumber();

const dataBaru={};

dataBaru[nomorDO]={

nim:
this.form.nim,

nama:
this.form.nama,

status:
'Dalam Perjalanan',

ekspedisi:
this.form.ekspedisi,

tanggalKirim:
this.form.tanggalKirim ||

new Date()
.toISOString()
.substr(0,10),

paket:
this.form.paket,

total:
this.form.total,

perjalanan:[

{

waktu:
new Date()
.toLocaleString(),

keterangan:
'DO dibuat'

}

]

};

this.$emit(
'add-do',
dataBaru
);

this.form={

nim:'',
nama:'',
ekspedisi:'',
tanggalKirim:'',
paket:'',
total:0

};

this.selectedPaket='';

alert(
'DO berhasil dibuat'
);

},

addProgress(item){

if(
!this.progressText
){

alert(
'Isi progress terlebih dahulu'
);

return;

}

const nomorDO =
Object.keys(item)[0];

item[nomorDO]
.perjalanan
.push({

waktu:
new Date()
.toLocaleString(),

keterangan:
this.progressText

});

this.progressText='';

}

},

template:`

<div class="container">

<div class="card">

<h2>

Tracking Delivery Order

</h2>

<input

v-model="keyword"

placeholder="
Cari Nomor DO atau NIM
"

@keyup.enter="
searchDO
"

@keyup.esc="
resetSearch
"

>

</div>

<div class="card">

<h3>

Tambah Delivery Order

</h3>

<div
class="
form-grid
"
>

<div>

<label>NIM</label>

<input
v-model="
form.nim
"
>

</div>

<div>

<label>Nama</label>

<input
v-model="
form.nama
"
>

</div>

<div>

<label>Ekspedisi</label>

<select
v-model="
form.ekspedisi
"
>

<option value="">
Pilih
</option>

<option

v-for="
item in pengirimanList
"

:key="
item.kode
"

:value="
item.nama
"

>

{{item.nama}}

</option>

</select>

</div>

<div>

<label>Paket</label>

<select
v-model="
selectedPaket
"
>

<option value="">
Pilih Paket
</option>

<option

v-for="
item in paket
"

:key="
item.kode
"

:value="
item.kode
"

>

{{item.kode}}
-
{{item.nama}}

</option>

</select>

</div>

<div>

<label>

Tanggal Kirim

</label>

<input

type="date"

v-model="
form.tanggalKirim
"

>

</div>

</div>

<div
v-if="
selectedPaketDetail
"
class="
card
mt-1
"
>

<h4>

Detail Paket

</h4>

<p>

Kode:
{{selectedPaketDetail.kode}}

</p>

<p>

Nama:
{{selectedPaketDetail.nama}}

</p>

<p>

Isi Paket:

</p>

<ul>

<li

v-for="
isi in selectedPaketDetail.isi
"

:key="
isi
"

>

{{isi}}

</li>

</ul>

<p>

Harga:

{{formatRupiah(
selectedPaketDetail.harga
)}}

</p>

</div>

<div
class="mt-2"
>

<button

class="
btn
btn-success
"

@click="
saveDO
"

>

Buat DO

</button>

</div>

</div>

<div

v-for="
item in filteredTracking
"

:key="
Object.keys(item)[0]
"

class="
tracking-box
"

>

<div>

<strong>

{{Object.keys(item)[0]}}

</strong>

</div>

<div>

NIM:

{{item[
Object.keys(item)[0]
].nim}}

</div>

<div>

Nama:

{{item[
Object.keys(item)[0]
].nama}}

</div>

<div>

Ekspedisi:

{{item[
Object.keys(item)[0]
].ekspedisi}}

</div>

<div>

Tanggal:

{{formatTanggal(

item[
Object.keys(item)[0]
].tanggalKirim

)}}

</div>

<div>

Total:

{{formatRupiah(

item[
Object.keys(item)[0]
].total

)}}

</div>

<hr>

<h4>

Riwayat Perjalanan

</h4>

<ul>

<li

v-for="
(
step,
index
)
in item[
Object.keys(item)[0]
].perjalanan
"

:key="
index
"

>

{{step.waktu}}
-
{{step.keterangan}}

</li>

</ul>

<input

v-model="
progressText
"

placeholder="
Tambah progress perjalanan
"

>

<button

class="
btn
btn-primary
"

@click="
addProgress(
item
)
"

>

Tambah Progress

</button>

</div>

</div>

`

}

);

template:
'#tpl-do-tracking'