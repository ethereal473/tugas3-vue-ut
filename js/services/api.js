const ApiService = {

    async loadData(){

        try{

            const response =
            await fetch(
                'data/dataBahanAjar.json'
            );

            const result =
            await response.json();

            return result;

        }
        catch(error){

            console.error(
                'Gagal membaca JSON',
                error
            );

            return {

                stok:[],
                tracking:[],
                paket:[],
                upbjjList:[],
                kategoriList:[],
                pengirimanList:[]

            };

        }

    }

};