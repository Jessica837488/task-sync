const cloudbase = require('@cloudbase/node-sdk');

const app = cloudbase.init({ 
  env: process.env.ENV_ID || 'test-jiaxishao-d9gnvlrh91eb1e5a5' 
});

const db = app.database();

exports.main = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
  
  // 处理 CORS 预检请求
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }
  
  try {
    let result;
    const method = event.httpMethod || event.method || 'GET';
    const body = event.body ? (typeof event.body === 'string' ? JSON.parse(event.body) : event.body) : {};
    
    // 路由处理
    if (method === 'GET') {
      // 获取任务列表
      const res = await db.collection('tasks').orderBy('dateTime', 'asc').get();
      result = { success: true, data: res.data };
    } 
    else if (method === 'POST') {
      // 添加任务
      const res = await db.collection('tasks').add({
        ...body,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      result = { success: true, id: res.id };
    }
    else if (method === 'PUT') {
      // 更新任务
      const { id, ...updateData } = body;
      await db.collection('tasks').doc(id).update({
        ...updateData,
        updatedAt: new Date()
      });
      result = { success: true };
    }
    else if (method === 'DELETE') {
      // 删除任务
      const { id } = body;
      await db.collection('tasks').doc(id).remove();
      result = { success: true };
    }
    
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result)
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: error.message })
    };
  }
};
