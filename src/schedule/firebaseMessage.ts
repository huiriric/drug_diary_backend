import * as firebase from 'firebase-admin';
import { PatientInfo } from 'src/patient/entities/patient.entity';
import { getRepository } from 'typeorm';
import Schedule from './entities/schedule.entity';

export async function sendFirebaseMessages() {
  const nodeSchedule = require('node-schedule');
  const title = '복약 알림'

  const sche = nodeSchedule.scheduleJob('0 */1 * * * *', async function () {
    sendRecur(title);
  })
}

export async function sendRecur(title: string) {
  var today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();
  const hour = today.getHours();
  const minute = today.getMinutes();

  const startday = new Date(year, month, day)
  const tokenDrugMap = new Map<string, any[]>();

  // console.log(hour + ': ' + minute);
  const list = await getRepository(Schedule).find({
    day: startday
  })
  for (var i = 0; i < list.length; i++) {

    for (var j = 0; j < list[i].number; j++) {
      if (list[i].hours[j] == hour && list[i].minutes[j] == minute && list[i].alarm[j]) {
        var patientInfo = await getRepository(PatientInfo).findOne({
          email: list[i].email
        });
        const token = patientInfo.token;
        const drug = list[i].drug.split(/(\d+)/)[0].split('(')[0];
        if (tokenDrugMap.has(token)) {
          tokenDrugMap.get(token).push(drug);
        } else {
          tokenDrugMap.set(token, [drug]);
        }
      }
    }
  }
  
  for (const [token, drugs] of tokenDrugMap) {
    var body = '';
    for (var i = 0; i < drugs.length; i++) {
      body += drugs[i];
      if (i < drugs.length - 1) body += ', ';
    }
    console.log(title +': ' +body);
    const payload = {
      notification: {
        title,
        body
      }
    }
    Promise.all([await firebase.messaging().sendToDevice(token, payload)]);
  }
}