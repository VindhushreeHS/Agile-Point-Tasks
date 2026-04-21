// class WeatherManager {//ES5
//     constructor() {
//         this.weatherHistory = [];
//     }

//     isValidDate(date) {
//         const d = new Date(date);
//         return !isNaN(d);
//     }

//     addWeather(city, date, temp, condition) {
//         if (!this.isValidDate(date)) {
//             console.error("Invalid date");
//             return;
//         }

//         const exists = this.weatherHistory.some(
//             day => day.city === city && day.date === date
//         );

//         if (exists) {
//             console.error("Record already exists for this city & date");
//             return;
//         }

//         const entry = {
//             id: Date.now(),
//             city,
//             date,
//             temp,
//             condition
//         };

//         this.weatherHistory.push(entry);
//         console.log(`Added weather for ${city} on ${date}`);
//     }

//     getAll() {
//         return this.weatherHistory;
//     }
// }



// class CityWeather extends WeatherManager {

//     getByCity(city) {
//         return this.weatherHistory.filter(day => day.city === city);
//     }

//     getByCityAndDate(city, date) {
//         return this.weatherHistory.find(
//             day => day.city === city && day.date === date
//         );
//     }

//     getByCityCondition(city, condition) {
//         return this.weatherHistory.filter(day =>
//             day.city === city &&
//             day.condition.toLowerCase() === condition.toLowerCase()
//         );
//     }

//     updateWeather(city, date, newTemp) {
//         const record = this.weatherHistory.find(
//             day => day.city === city && day.date === date
//         );

//         if (record) {
//             record.temp = newTemp;
//             console.log(`Updated ${city} on ${date}`);
//         } else {
//             console.error("Record not found");
//         }
//     }

//     // deleteWeather(city, date) {
//     //     this.weatherHistory = this.weatherHistory.filter(
//     //         day => !(day.city === city && day.date === date)
//     //     );
//     // }

//     deleteWeather(city, date) {
//         const index = this.weatherHistory.findIndex(
//             day => day.city === city && day.date === date
//         );

//         if (index !== -1) {
//             this.weatherHistory.splice(index, 1);
//             console.log("Deleted successfully");
//         } else {
//             console.error("Record not found");
//         }
//     }

//     getCitySummary(city) {
//         const records = this.getByCity(city);

//         if (records.length === 0) return null;

//         const temps = records.map(r => r.temp);

//         return {
//             city,
//             total: records.length,
//             min: Math.min(...temps),
//             max: Math.max(...temps),
//             avg: (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(2)
//         };
//     }
// }

// const app = new CityWeather();

// // Add data
// app.addWeather("Bangalore", "2026-03-10", 30, "Hot");
// app.addWeather("Chennai", "2026-03-10", 34, "Hot");
// app.addWeather("Bangalore", "2026-03-11", 25, "Cloudy");

// // Get city data
// console.log(app.getByCity("Bangalore"));

// // Get specific record
// console.log(app.getByCityAndDate("Chennai", "2026-03-10"));

// // Update
// app.updateWeather("Bangalore", "2026-03-10", 32);

// // Summary
// console.log(app.getCitySummary("Bangalore"));





function WeatherManager() {
    this.weatherHistory = [];
}

WeatherManager.prototype.isValidDate = function(date) {
    var d = new Date(date);
    return !isNaN(d);
};

WeatherManager.prototype.addWeather = function(city, date, temp, condition) {

    if (!this.isValidDate(date)) {
        console.log("Invalid date");
        return;
    }

    var exists = this.weatherHistory.some(function(day) {
        return day.city === city && day.date === date;
    });

    if (exists) {
        console.log("Data already exists");
        return;
    }

    var entry = {
        id: Date.now(),
        city: city,
        date: date,
        temp: temp,
        condition: condition
    };

    this.weatherHistory.push(entry);
    console.log("Added weather for " + city + " on " + date);
};

WeatherManager.prototype.getAll = function() {
    return this.weatherHistory;
};

function CityWeather() {
    WeatherManager.call(this);
}

CityWeather.prototype = Object.create(WeatherManager.prototype);
CityWeather.prototype.constructor = CityWeather;

CityWeather.prototype.getByCity = function(city) {
    return this.weatherHistory.filter(function(day) {
        return day.city === city;
    });
};

CityWeather.prototype.getByCityAndDate = function(city, date) {
    return this.weatherHistory.find(function(day) {
        return day.city === city && day.date === date;
    });
};

CityWeather.prototype.getByCityAndCondition = function(city, condition) {
    return this.weatherHistory.filter(function(day) {
        return day.city === city &&
               day.condition.toLowerCase() === condition.toLowerCase();
    });
};

CityWeather.prototype.updateWeather = function(city, targetDate, temp) {

    if (!this.isValidDate(targetDate)) {
        console.log("Invalid date");
        return;
    }

    var record = this.weatherHistory.find(function(day) {
        return day.city === city && day.date === targetDate;
    });

    if (record) {
        record.temp = temp;
        console.log("Updated " + city + " on " + targetDate);
    } else {
        console.log("Record not found");
    }
};

// CityWeather.prototype.deleteWeather = function(city, targertDate){
//     if(!this.isValidDate(targertDate)){
//         console.log("Inavlid Date");
//         return;
//     }

//     var exists = this.weatherHistory.some(function(day){
//         return day.city === city && day.targertDate === date;
//     });

//     if(exists){
//         var del = this.weatherHistory.filter(function(day){
//             day.city !== city && day.targertDate !== date;
//         })
//         this.weatherHistory.push(del);
//     }
//     else{
//         console.log(`This perticular city: ${city} with this date: ${date} doesnt exits`);
//     }
// };

CityWeather.prototype.deleteWeather = function(city, targetDate) {

    if (!this.isValidDate(targetDate)) {
        console.log("Invalid date");
        return;
    }

    var index = this.weatherHistory.findIndex(function(day) {
        return day.city === city && day.date === targetDate;
    });

    if (index !== -1) {
        this.weatherHistory.splice(index, 1);
        console.log("Deleted successfully");
    } else {
        console.log("Record not found");
    }
};

CityWeather.prototype.getCitySummary = function(city) {

    var records = this.getByCity(city);

    if (records.length === 0) return null;

    var temps = records.map(function(r) {
        return r.temp;
    });

    return {
        city: city,
        total: records.length,
        min: Math.min.apply(null, temps),
        max: Math.max.apply(null, temps),
        avg: (temps.reduce(function(a, b) {
            return a + b;
        }, 0) / temps.length).toFixed(2)
    };
};

var app = new CityWeather();

app.addWeather("Bangalore", "2026-03-10", 30, "Hot");
app.addWeather("Chennai", "2026-03-10", 34, "Hot");
app.addWeather("Bangalore", "2026-03-11", 25, "Cloudy");

console.log(app.getByCity("Bangalore"));
console.log(app.getByCityAndDate("Chennai", "2026-03-10"));

app.updateWeather("Bangalore", "2026-03-10", 32);

console.log(app.getCitySummary("Bangalore"));

