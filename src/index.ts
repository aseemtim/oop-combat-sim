class Bullet 
{
    dmgType = '';
}

class Magazine
{
    maxSize: number = 0;
    //Bullet bullet;
    curretNumOfBullets: number = 0;
}
class Gun
{
    damage:number = 1;
    maxBulletCapacity: number = 5;
    currentNumOfBullets: number = 1;

    shoot()
    {
        if (this.currentNumOfBullets == 0) 
        {
            console.log("Empty magazine! Please reload!");
        }
        else
        {
            console.log(`You did ${this.damage} damage`);
            this.currentNumOfBullets -= 1;
        }
    }
    reload()
    {
        this.currentNumOfBullets = this.maxBulletCapacity;
        console.log("Reload successful.\n");
        this.checkMagazine();
    }
    checkMagazine()
    {
        console.log(`You have ${this.currentNumOfBullets} bullets left`);
    }
}

const gun: Gun = new Gun();
console.log(gun.shoot());
console.log(gun.shoot());
console.log(gun.checkMagazine());
console.log(gun.reload());
console.log(gun.shoot());
console.log(gun.checkMagazine());