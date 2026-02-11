import { BadRequestException, Injectable } from '@nestjs/common';

interface WaitlistRepository {
    addToWaitlist(email: string): boolean;
    getWaitlist(): string[];
    getWaitlistStatus(email:string): number | boolean;

}



@Injectable()
export class WaitlistService  implements WaitlistRepository {

    private waitlist: string[] = [];
    
    addToWaitlist(email: string): boolean {
        if(this.getWaitlistStatus(email) !== false) {
            return false;
        }
        this.waitlist.push(email);
        return true
    }

     getWaitlist(): string[] {
        return this.waitlist;
    }

    getWaitlistStatus(email: string): number | boolean {
        const index = this.waitlist.indexOf(email);
        if (index === -1) {
            return false;
        } else {
            return index + 1;
        }
    }
  
}