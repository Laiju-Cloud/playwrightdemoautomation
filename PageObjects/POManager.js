import { Saucelogin } from '../PageObjects/Saucelogin.js';
import { Dashboard } from '../PageObjects/Dashboard.js';

class POManager{
    constructor(page){
        this.page = page;
        this.saucelogin = new Saucelogin(this.page);
        this.dashboard = new Dashboard(this.page)

    }
    getLoginPage(){

        return this.saucelogin;

    }
    getdashboard(){
        return this.dashboard;
    }
}
module.exports ={POManager};