import { Injectable } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity';

@Injectable()
export class CoffeeService {
    private coffees: Coffee[] = [
        { id: 1, name: 'Espresso', origin: 'Italy', flavours: ['strong', 'bitter'] },
        { id: 2, name: 'Latte', origin: 'Italy', flavours: ['milky', 'smooth'] },
    ];

    findAll() {
        return this.coffees;
    }

    findOne(id: number) {
        return this.coffees.find(coffee => coffee.id === id);
    }

    create(coffee: Coffee) {
        const newCoffee = {
            ...coffee,
            id: this.coffees.length + 1,
        };
        this.coffees.push(newCoffee);
        return newCoffee;
    }

    remove(id: number) {
        this.coffees = this.coffees.filter(coffee => coffee.id !== id);
    }

    update(id: number, updateData: Partial<Coffee>) {
        const coffee = this.findOne(id);
        if (coffee) {
            Object.assign(coffee, updateData);
            return coffee;
        }   
        return null;
    }
}
