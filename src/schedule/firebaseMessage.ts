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


  const list = await getRepository(Schedule).find({
    startday: startday
  })
  for (var i = 0; i < list.length; i++) {

    for (var j = 0; j < list[i].number; j++) {
      if (list[i].hours[j] == hour && list[i].minutes[j] == minute && list[i].alarm[j]) {
        var patientInfo = await getRepository(PatientInfo).findOne({
          email: list[i].email
        });
        const token = patientInfo.token;
        const body = list[i].drug
        const payload = {
          notification: {
            title,
            body
          }
        };
        console.log(patientInfo);
        Promise.all([await firebase.messaging().sendToDevice(token, payload)]);
      }
    }
  }
}