<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">
      Version Control + Docker Demo (Quasar)
    </div>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Git Workflow (ตัวอย่างขั้นตอนทำงาน)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(step, index) in gitSteps" :key="index">
            <q-item-section avatar>
              <q-badge>{{ index + 1 }}</q-badge>
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ step.title }}</q-item-label>
              <q-item-label caption>{{ step.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Docker Concepts (สรุปสั้น ๆ)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(item, index) in dockerItems" :key="index">
            <q-item-section>
              <q-item-label>{{ item.title }}</q-item-label>
              <q-item-label caption>{{ item.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <!-- Docker Quick Reference Card ตามที่โจทย์การบ้านกำหนด -->
    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Docker Quick Reference</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(item, index) in dockerCommands" :key="index">
            <q-item-section avatar>
              <q-badge color="primary">{{ index + 1 }}</q-badge>
            </q-item-section>
            <q-item-section>
              <q-item-label class="text-weight-bold">{{ item.command }}</q-item-label>
              <q-item-label caption>{{ item.description }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">ข้อมูลจาก Express API</div>

        <q-spinner v-if="loading" color="primary" size="2em" aria-label="กำลังโหลด" />
        <q-banner v-else-if="apiError" class="bg-red-1 text-red-9" role="alert">
          {{ apiError }}
        </q-banner>
        <q-list v-else-if="apiData" bordered separator class="q-mt-sm">
          <q-item v-for="(item, key) in apiData" :key="key">
            <q-item-section>
              <q-item-label>{{ item.title }}</q-item-label>
              <q-item-label caption>{{ item.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>

        <q-btn
          class="q-mt-md"
          color="primary"
          label="โหลดข้อมูลใหม่"
          :disable="loading"
          @click="fetchData"
        />
      </q-card-section>
    </q-card>

    <q-card>
      <q-card-section>
        <div class="text-h6">ข้อมูลนักศึกษา (จาก Backend service.js)</div>

        <q-spinner v-if="loading" color="primary" size="2em" aria-label="กำลังโหลดข้อมูลนักศึกษา" />
        <q-banner v-else-if="studentError" class="bg-red-1 text-red-9" role="alert">
          {{ studentError }}
        </q-banner>
        <q-list v-else-if="studentData" bordered separator class="q-mt-sm">
          <q-item>
            <q-item-section>
              <q-item-label caption>ชื่อ</q-item-label>
              <q-item-label>{{ studentData.firstName }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label caption>นามสกุล</q-item-label>
              <q-item-label>{{ studentData.lastName }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label caption>รหัสนักศึกษา</q-item-label>
              <q-item-label>{{ studentData.studentId }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'

const gitSteps = [
  {
    title: 'แก้โค้ด Quasar ใน src/',
    detail: 'เพิ่มหน้า / component ใหม่ เช่น IndexPage.vue, Layout ต่าง ๆ',
  },
  {
    title: 'ตรวจสอบสถานะไฟล์',
    detail: 'ใช้คำสั่ง `git status` ดูว่าไฟล์ไหนเปลี่ยนแปลงบ้าง',
  },
  {
    title: 'เพิ่มไฟล์เข้า staging',
    detail: 'จากรากโปรเจกต์ ใช้ git add frontend/src/pages/IndexPage.vue',
  },
  {
    title: 'สร้าง commit พร้อมข้อความแบบ Conventional Commits',
    detail: 'เช่น `feat: add Git workflow demo page`',
  },
  {
    title: 'push ขึ้น GitHub',
    detail: 'ใช้ git push -u origin feature/quasar-demo แล้วเปิด Pull Request',
  },
]

const dockerItems = [
  {
    title: 'Image',
    detail: 'แพ็กเกจที่มีไฟล์และการตั้งค่าที่ใช้สร้าง container เช่น image ที่รวม Quasar SPA กับ Nginx',
  },
  {
    title: 'Container',
    detail: 'อินสแตนซ์ที่สร้างจาก image เช่น container ที่รัน Nginx เพื่อเสิร์ฟไฟล์ Quasar',
  },
  {
    title: 'Volume',
    detail: 'เก็บข้อมูลให้คงอยู่แยกจากวงจรชีวิตของ container เช่น ไฟล์อัปโหลดของ backend',
  },
  {
    title: 'Network',
    detail: 'ให้บริการใน Docker ติดต่อกันได้ เช่น Nginx ส่งต่อคำขอไปยัง Express',
  },
]

const dockerCommands = [
  {
    command: 'docker build -t <image-name> <path>',
    description: 'ใช้เมื่อต้องการสร้าง Docker Image จาก Dockerfile (เช่น หลังเขียนโค้ดเสร็จแล้วต้องการแพ็กแอปพลิเคชัน)',
  },
  {
    command: 'docker run -d -p <host-port>:<container-port> --name <name> <image>',
    description: 'ใช้เมื่อต้องการสร้างและรัน Container ในพื้นหลัง (Background Mode) พร้อมกำหนดชื่อและเชื่อมโยงพอร์ตเข้ากับเครื่อง Host',
  },
  {
    command: 'docker ps',
    description: 'ใช้เมื่อต้องการตรวจสอบรายการ Container ที่กำลังทำงานอยู่ ดูสถานะและพอร์ตที่เปิดใช้งาน',
  },
  {
    command: 'docker stop <container-name> && docker rm <container-name>',
    description: 'ใช้เมื่อต้องการหยุดการทำงานของ Container และลบ Container นั้นออกจากเครื่องเพื่อคืนพอร์ตและทรัพยากร',
  },
  {
    command: 'docker compose up -d --build',
    description: 'ใช้เมื่อต้องการสั่ง build image และเริ่มรันบริการทั้งหมดที่กำหนดไว้ในไฟล์ docker-compose.yml พร้อมกันในโหมด Background',
  },
  {
    command: 'docker compose down',
    description: 'ใช้เมื่อต้องการหยุดและลบ Container รวมถึง Network ทั้งหมดที่สร้างจาก docker-compose.yml เพื่อคืนทรัพยากร',
  },
]

const apiData = ref(null)
const studentData = ref(null)
const loading = ref(false)
const apiError = ref('')
const studentError = ref('')

async function fetchData() {
  loading.value = true
  apiError.value = ''
  studentError.value = ''

  const [demoResult, studentResult] = await Promise.allSettled([
    axios.get('/api/demo', { timeout: 5000 }),
    axios.get('/api/student', { timeout: 5000 }),
  ])

  if (demoResult.status === 'fulfilled') {
    apiData.value = demoResult.value.data
  } else {
    apiError.value = 'โหลดข้อมูลจาก Express API ไม่สำเร็จ ลองกดโหลดข้อมูลใหม่'
  }

  if (studentResult.status === 'fulfilled') {
    studentData.value = studentResult.value.data
  } else {
    studentError.value = 'โหลดข้อมูลนักศึกษาจาก Express API ไม่สำเร็จ'
  }

  loading.value = false
}

onMounted(fetchData)
</script>
