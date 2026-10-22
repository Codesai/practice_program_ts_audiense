import {TimeInsideParking} from "../TimeInsideParking";
import {FeesCalculator} from '../FeesCalculator';
import {ParkingFee} from "../ParkingFee";
import {BasicFeesCalculator} from "./BasicFeesCalculator";

export class AdvancedParkingFeesCalculator implements FeesCalculator {
    private readonly maxGracePeriod: number = 10 / 60;
    private readonly weekdaysParkingFeesCalculator = new BasicFeesCalculator();
    private readonly flatRatePerHourDuringWeekends = 2;

    calculate(duration: TimeInsideParking): ParkingFee {
        if (duration.inHours() <= this.maxGracePeriod) {
            return new ParkingFee(0);
        }

        if (this.isWeekend(duration)) {
            const fee = this.flatRatePerHourDuringWeekends * this.roundUp(duration);
            return new ParkingFee(fee);
        }

        return this.weekdaysParkingFeesCalculator.calculate(duration);
    }

    private roundUp(duration: TimeInsideParking): number {
        return Math.ceil(duration.inHours());
    }

    private isWeekend(duration: TimeInsideParking): boolean {
        const SATURDAY = 6;
        const SUNDAY = 0;
        let entryDay = duration.entryTime.getDay();
        return entryDay === SATURDAY || entryDay === SUNDAY;
    }
}
