const findTheOldest = function(people) {
    const currentYear = new Date().getFullYear();

    const getAge = function(person) {
        if (person.yearOfDeath) {
        return person.yearOfDeath - person.yearOfBirth;
        } else {
            return currentYear - person.yearOfBirth;
        };
    };

    return people.reduce((oldest, person) => {
        if(getAge(person) > getAge(oldest)){
            return person;
        }
        return oldest;
    });
};

// Do not edit below this line
module.exports = findTheOldest;
