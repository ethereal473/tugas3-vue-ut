Vue.component(

'status-badge',

{

props:[
'qty',
'safety'
],

computed:{

label(){

if(this.qty===0)
return 'Kosong';

if(
this.qty<
this.safety
)
return 'Menipis';

return 'Aman';

},

badgeClass(){

if(this.qty===0)
return 'badge-danger';

if(
this.qty<
this.safety
)
return 'badge-warning';

return 'badge-success';

}

},

template:
'#tpl-status-badge'

}

);