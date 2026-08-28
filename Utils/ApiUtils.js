class ApiUtils{
    // class holds all methods
    // constructor

    
        constructor(apiContext, LoginPayload){
            this.apiContext = apiContext;
            this.LoginPayload = LoginPayload;

        }

        

    async getToken(){

        

        // post request done with payload data for login (check browser Network)
        // use network level post url ONLY
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
            {
                data: this.LoginPayload
            })

       
        const loginResponseJason = await loginResponse.json();
        // 
        const token = loginResponseJason.token;
        //console.log(token)

        return token;

    }


    async createOrder(OrderPayload){

        let response = {};
        response.token = await this.getToken();
        // create pre-request order 'ADIDAS ORIGINAL'-6960eae1c941646b7a8b3ed3
            const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: OrderPayload,
                    headers:{
                        // keeping same session id
                        'Authorization': response.token ,
                        // make sure response is json
                        'Content-Type': 'application/json'
                    },
                    
                }
            )
            const orderResponseJason = await orderResponse.json();
            console.log(orderResponseJason)
            // as orders is a array
            const orderId = orderResponseJason.orders[0];
            // store orderId in response array
            response.orderId = orderId;
            //console.log(orderId)

           return response;
        



    }



}


// export outside class
module.exports = {ApiUtils};