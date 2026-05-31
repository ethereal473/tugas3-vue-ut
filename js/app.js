new Vue({

    el:"#app",

    data:{

        tab:"stok",

        stok:[],

        tracking:[],

        paket:[],

        upbjjList:[],

        kategoriList:[],

        pengirimanList:[]
    },

    methods:{

        loadData(){

            ApiService.loadData()
            .then(data=>{

                this.stok = data.stok;

                this.tracking = data.tracking;

                this.paket = data.paket;

                this.upbjjList = data.upbjjList;

                this.kategoriList = data.kategoriList;

                this.pengirimanList =
                data.pengirimanList;

            });

        },

        addStock(newData){

            this.stok.push(newData);

        },

        updateStock(payload){

            const index =
            this.stok.findIndex(
                item =>
                item.kode === payload.kode
            );

            if(index !== -1){

                Vue.set(
                    this.stok,
                    index,
                    payload
                );

            }

        },

        deleteStock(kode){

            this.stok =
            this.stok.filter(
                item => item.kode !== kode
            );

        },

        addDeliveryOrder(data){

            this.tracking.push(data);

        }

    },

    mounted(){

        this.loadData();

    }

});