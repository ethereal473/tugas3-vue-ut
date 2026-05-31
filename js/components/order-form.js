Vue.component(

'order-form',

{

props:[
    'editData',
    'upbjjList',
    'kategoriList'
],

data(){

    return{

        form:{
            kode:'',
            judul:'',
            kategori:'',
            upbjj:'',
            lokasiRak:'',
            harga:0,
            qty:0,
            safety:0,
            catatanHTML:''
        }

    }

},

watch:{

    editData:{
        immediate:true,

        handler(val){

            if(val){

                this.form =
                Object.assign(
                    {},
                    val
                );

            }

        }

    }

},

methods:{

    resetForm(){

        this.form = {

            kode:'',
            judul:'',
            kategori:'',
            upbjj:'',
            lokasiRak:'',
            harga:0,
            qty:0,
            safety:0,
            catatanHTML:''

        };

    },

    submitForm(){

        if(
            !this.form.kode ||
            !this.form.judul
        ){

            alert(
            'Kode dan Judul wajib diisi'
            );

            return;
        }

        if(this.editData){

            this.$emit(
                'update',
                Object.assign(
                    {},
                    this.form
                )
            );

        }
        else{

            this.$emit(
                'save',
                Object.assign(
                    {},
                    this.form
                )
            );

        }

        this.resetForm();

    }

},

template:`

<div class="card">

<h3 class="mb-1">

{{ editData ?
'Edit Bahan Ajar' :
'Tambah Bahan Ajar' }}

</h3>

<div class="form-grid">

<div>

<label>Kode MK</label>

<input
v-model="form.kode"
@keyup.enter="submitForm"
>

</div>

<div>

<label>Judul</label>

<input
v-model="form.judul"
@keyup.enter="submitForm"
>

</div>

<div>

<label>Kategori</label>

<select
v-model="form.kategori"
>

<option value="">
Pilih
</option>

<option
v-for="
item in kategoriList
"
:key="item"
:value="item"
>
{{ item }}
</option>

</select>

</div>

<div>

<label>UPBJJ</label>

<select
v-model="form.upbjj"
>

<option value="">
Pilih
</option>

<option
v-for="
item in upbjjList
"
:key="item"
:value="item"
>
{{ item }}
</option>

</select>

</div>

<div>

<label>Lokasi Rak</label>

<input
v-model="
form.lokasiRak
"
>

</div>

<div>

<label>Harga</label>

<input
type="number"
v-model.number="
form.harga
"
>

</div>

<div>

<label>Qty</label>

<input
type="number"
v-model.number="
form.qty
"
>

</div>

<div>

<label>Safety</label>

<input
type="number"
v-model.number="
form.safety
"
>

</div>

</div>

<div class="mt-2">

<button
class="
btn
btn-success
"
@click="
submitForm
"
>

Simpan

</button>

</div>

</div>

`

}


);

template:
'#tpl-order-form'