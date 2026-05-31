Vue.component(

'ba-stock-table',

{

props:[

'stok',
'upbjjList',
'kategoriList'

],

data(){

return{

selectedUpbjj:'',

selectedKategori:'',

sortBy:'judul',

showLowStock:false,

editItem:null,

showModal:false,

deleteKode:null

}

},

watch:{

selectedUpbjj(){

this.selectedKategori='';

}

},

computed:{

filteredData(){

let data=[...this.stok];

if(this.selectedUpbjj){

data=
data.filter(

item=>
item.upbjj===
this.selectedUpbjj

);

}

if(this.selectedKategori){

data=
data.filter(

item=>
item.kategori===
this.selectedKategori

);

}

if(this.showLowStock){

data=
data.filter(

item=>

item.qty===0 ||

item.qty<
item.safety

);

}

if(
this.sortBy==='judul'
){

data.sort(

(a,b)=>

a.judul.localeCompare(
b.judul
)

);

}

if(
this.sortBy==='harga'
){

data.sort(

(a,b)=>

a.harga-b.harga

);

}

if(
this.sortBy==='qty'
){

data.sort(

(a,b)=>

a.qty-b.qty

);

}

return data;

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

editData(item){

this.editItem =
Object.assign(
{},
item
);

},

saveData(data){

this.$emit(
'add-stock',
data
);

},

updateData(data){

this.$emit(
'update-stock',
data
);

this.editItem=null;

},

confirmDelete(kode){

this.deleteKode=kode;

this.showModal=true;

},

deleteData(){

this.$emit(

'delete-stock',

this.deleteKode

);

this.showModal=false;

},

resetFilter(){

this.selectedUpbjj='';

this.selectedKategori='';

this.sortBy='judul';

this.showLowStock=false;

}

},

template:`

<div class="container">

<order-form

:edit-data="
editItem
"

:upbjj-list="
upbjjList
"

:kategori-list="
kategoriList
"

@save="
saveData
"

@update="
updateData
"

>
</order-form>

<div class="card">

<h3>

Filter Data

</h3>

<div
class="
filter-grid
"
>

<select
v-model="
selectedUpbjj
"
>

<option value="">
Semua UPBJJ
</option>

<option
v-for="
u in upbjjList
"
:key="u"
:value="u"
>

{{u}}

</option>

</select>

<select
v-model="
selectedKategori
"
v-if="
selectedUpbjj
"
>

<option value="">
Semua Kategori
</option>

<option
v-for="
k in kategoriList
"
:key="k"
:value="k"
>

{{k}}

</option>

</select>

<select
v-model="
sortBy
"
>

<option value="judul">
Sort Judul
</option>

<option value="harga">
Sort Harga
</option>

<option value="qty">
Sort Qty
</option>

</select>

<label>

<input
type="checkbox"
v-model="
showLowStock
"
>

Stok Menipis

</label>

<button
class="
btn
btn-warning
"
@click="
resetFilter
"
>

Reset

</button>

</div>

</div>

<table>

<thead>

<tr>

<th>Kode</th>
<th>Judul</th>
<th>Kategori</th>
<th>UPBJJ</th>
<th>Rak</th>
<th>Harga</th>
<th>Qty</th>
<th>Safety</th>
<th>Status</th>
<th>Aksi</th>

</tr>

</thead>

<tbody>

<tr
v-for="
item in filteredData
"
:key="
item.kode
"
>

<td>
{{item.kode}}
</td>

<td>
{{item.judul}}
</td>

<td>
{{item.kategori}}
</td>

<td>
{{item.upbjj}}
</td>

<td>
{{item.lokasiRak}}
</td>

<td>
{{formatRupiah(
item.harga
)}}
</td>

<td>
{{item.qty}} buah
</td>

<td>
{{item.safety}} buah
</td>

<td>

<div
class="
tooltip
"
>

<status-badge

:qty="
item.qty
"

:safety="
item.safety
"

>
</status-badge>

<div
class="
tooltip-content
"
v-html="
item.catatanHTML
"
>
</div>

</div>

</td>

<td>

<button
class="
btn
btn-primary
"
@click="
editData(item)
"
>

Edit

</button>

<button
class="
btn
btn-danger
"
@click="
confirmDelete(
item.kode
)
"
>

Hapus

</button>

</td>

</tr>

</tbody>

</table>

<app-modal

:show="
showModal
"

title="
Konfirmasi
"

message="
Yakin ingin menghapus data?
"

@close="
showModal=false
"

@confirm="
deleteData
"

>
</app-modal>

</div>

`

}

);

template:
'#tpl-stock-table'