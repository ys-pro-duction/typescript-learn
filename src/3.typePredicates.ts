type Fish = { swim: () => void };
type Bird = { fly: () => void };

type Pet = Fish | Bird

function isFish(pet: Pet): pet is Fish {
    return (pet as Fish).swim !== undefined
}

function move(pet: Pet) {
    if (isFish(pet)){
        pet.swim()
    }else{
        pet.fly()
    }
}

const goldFish: Fish = {
    swim: () =>{
        console.log("swim......")
    }
}

move(goldFish)