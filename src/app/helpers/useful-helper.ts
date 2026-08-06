import {HeaderColumn} from "../intermediary/entities/header-column";

export class UsefulHelper {
  // ************** Helpers Create Dynamic Columns
  public static convertObjectToHeaderColumns(object: any, ignoreKeys: string[]): HeaderColumn[] {
    const headerColumns = []
    const objectKeys = Object.keys(object)
    for (let key of objectKeys) {
      if (ignoreKeys.indexOf(key) === -1) {
        headerColumns.push({field: key, header: key.toUpperCase()})
      }
    }

    if (ignoreKeys.indexOf('action') === -1) { // if -1 is mean not found
      headerColumns.push({field: 'action', header: 'action'.toUpperCase()}) // basic mode update & delete buttons
    }

    return headerColumns
  }
}
