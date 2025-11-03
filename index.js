// Comment in the line below to fix "TypeError: Class extends value undefined is not a constructor or null"
// import { DataSource as DataSourceFromBarrel } from 'typeorm';
import { DataSource as DataSourceFromDeep } from 'typeorm/data-source/DataSource.js';

if (typeof DataSourceFromDeep !== 'undefined') {
 console.log('DataSourceFromDeep', DataSourceFromDeep)
}
if (typeof DataSourceFromBarrel !== 'undefined') {
 console.log('DataSourceFromBarrel', DataSourceFromBarrel);
}
