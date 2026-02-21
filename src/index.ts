class Gun
{
    damage: number;
    maxBulletCapacity: number;
    currentNumOfBullets: number;

    constructor(dmg: number, maxBulletCap: number)
    {
        this.damage = dmg;
        this.maxBulletCapacity = maxBulletCap;
        this.currentNumOfBullets = this.maxBulletCapacity
    }


    shoot()
    {
        if (this.currentNumOfBullets == 0) 
        {
            return 0;
        }
        else
        {
            this.currentNumOfBullets -= 1;
            return this.damage;
        }
    }


    reload()
    {
        this.currentNumOfBullets = this.maxBulletCapacity;
        console.log("Reload successful.\n");
    }


    checkMagazine()
    {
        return this.currentNumOfBullets;
    }
}

const handGun: Gun = new Gun(1, 5);
//const shotGun: Gun = new Gun(3, 2)
handGun.shoot();
handGun.shoot();
console.log(`You have ${handGun.checkMagazine()} bullets left`);
handGun.reload();
handGun.shoot();
console.log(`You have ${handGun.checkMagazine()} bullets left`);