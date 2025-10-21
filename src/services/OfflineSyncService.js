import AsyncStorage from '@react-native-async-storage/async-storage';
import SQLite from 'react-native-sqlite-storage';
import NetInfo from "@react-native-community/netinfo";
import axios from 'axios';

class OfflineSyncService {
  constructor() {
    this.db = null;
    this.initDatabase();
  }

  async initDatabase() {
    this.db = await SQLite.openDatabase({
      name: 'ELearningOffline.db',
      location: 'default'
    });

    // Create necessary tables
    await this.createTables();
  }

  async createTables() {
    const queries = [
      `CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY,
        title TEXT,
        moduleData TEXT,
        downloadStatus TEXT
      )`,
      `CREATE TABLE IF NOT EXISTS user_progress (
        courseId INTEGER,
        moduleId INTEGER,
        completionStatus TEXT,
        lastAccessedTime DATETIME
      )`
    ];

    for (let query of queries) {
      await this.executeQuery(query);
    }
  }

  async executeQuery(query, params = []) {
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          query, 
          params, 
          (tx, results) => resolve(results),
          (tx, error) => reject(error)
        );
      });
    });
  }

  async syncCourseData(userId) {
    const isConnected = await NetInfo.fetch().then(state => state.isConnected);
    
    if (isConnected) {
      try {
        const response = await axios.get(`/api/courses/${userId}`);
        const courses = response.data;

        for (let course of courses) {
          await this.storeCourseOffline(course);
        }
      } catch (error) {
        console.error('Sync Error:', error);
      }
    }
  }

  async storeCourseOffline(course) {
    const insertQuery = `
      INSERT OR REPLACE INTO courses 
      (id, title, moduleData, downloadStatus) 
      VALUES (?, ?, ?, ?)
    `;

    await this.executeQuery(insertQuery, [
      course.id, 
      course.title, 
      JSON.stringify(course.modules),
      'downloaded'
    ]);
  }

  async getUserProgress(courseId) {
    const query = 'SELECT * FROM user_progress WHERE courseId = ?';
    const results = await this.executeQuery(query, [courseId]);
    return results.rows.raw();
  }

  async updateUserProgress(courseId, moduleId, status) {
    const upsertQuery = `
      INSERT OR REPLACE INTO user_progress 
      (courseId, moduleId, completionStatus, lastAccessedTime)
      VALUES (?, ?, ?, datetime('now'))
    `;

    await this.executeQuery(upsertQuery, [courseId, moduleId, status]);
  }
}

export default new OfflineSyncService();