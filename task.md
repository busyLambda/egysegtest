Készíts egy EmployeeStatistics nevű osztályt, amely egy dolgozók adatait tartalmazó listából különböző statisztikai adatokat számít ki.
Az osztály konstruktorában egy Employee típusú listát várjon paraméterként, a típus az alábbi adatokat tartalmazza (A típust javascript nyelvben nem kötelező felvenni, de a későbbi feladatok megoldása során ügyelj rá, hogy a megfelelő értékeket használj):
name (String) – Dolgozó neve
age (number) – Dolgozó életkora
salary (number) – Dolgozó fizetése
Implementáld az alábbi metódusokat az osztályban (hibakezeléssel nem kell foglalkozni)
getAverageSalary(): Visszaadja a dolgozók átlagfizetését.
getMaxSalary(): Visszaadja a legmagasabb fizetést.
getMinSalary(): Visszaadja a legalacsonyabb fizetést.
getAverageAge(): Visszaadja a dolgozók átlagéletkorát.
getHighestPaidEmployee(): Visszaadja a legjobban fizetett dolgozó nevét.
Készíts teszteket a 2. feladatban implementált függvényekre az órán tanult tesztelési keretrendszer segítségével. Minden függvényre legalább 2 különböző adathalmazzal készüljön teszteset. Amelyik függvénynek bemenő paramétere van ott legalább 3 különböző bemenő paraméterrel tesztelj.
Extra feladatok:
Egészítsd ki függvényeket hibakezeléssel a teszteseteket egészítsd ki ezek tesztelésével.
A konstruktorban kötelező legyen megadni a listát, null és undefined ne lehessen az itt kapott lista értéke. Hiba esetén kivételt dobj "A dolgozók megadása kötelező" hibaüzenettel.
Az összes függvény dobjon kivételt, ha a lista üres, "Nincsenek dolgozók az adatbázisban" hibaüzenettel
Használj typescript nyelvet

