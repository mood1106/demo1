// 用户管理功能测试脚本
// 在浏览器控制台中运行此脚本来测试所有功能

console.log('🧪 开始测试用户管理功能...');

// 测试1: 检查页面是否正常加载
const checkPageLoad = () => {
  const userContainer = document.querySelector('.user-container');
  if (userContainer) {
    console.log('✅ 用户管理页面加载成功');
    return true;
  } else {
    console.error('❌ 用户管理页面加载失败');
    return false;
  }
};

// 测试2: 检查搜索表单
const checkSearchForm = () => {
  const searchForm = document.querySelector('.search-form');
  const inputs = searchForm.querySelectorAll('input');
  const selects = searchForm.querySelectorAll('select');
  
  if (inputs.length >= 2 && selects.length >= 2) {
    console.log('✅ 搜索表单元素正常');
    return true;
  } else {
    console.error('❌ 搜索表单元素缺失');
    return false;
  }
};

// 测试3: 检查表格
const checkTable = () => {
  const table = document.querySelector('.el-table');
  const rows = table.querySelectorAll('.el-table__row');
  
  if (table && rows.length > 0) {
    console.log(`✅ 数据表格正常，显示 ${rows.length} 行数据`);
    return true;
  } else {
    console.error('❌ 数据表格异常');
    return false;
  }
};

// 测试4: 模拟搜索功能
const testSearch = () => {
  const usernameInput = document.querySelector('input[placeholder="请输入用户名"]');
  if (usernameInput) {
    usernameInput.value = 'admin';
    usernameInput.dispatchEvent(new Event('input'));
    console.log('✅ 搜索输入测试成功');
    return true;
  } else {
    console.error('❌ 搜索输入测试失败');
    return false;
  }
};

// 测试5: 检查按钮功能
const checkButtons = () => {
  const buttons = document.querySelectorAll('.el-button');
  const buttonTypes = Array.from(buttons).map(btn => btn.textContent.trim());
  
  const requiredButtons = ['新增用户', '批量删除', '导出', '搜索', '重置'];
  const hasAllButtons = requiredButtons.every(btn => buttonTypes.includes(btn));
  
  if (hasAllButtons) {
    console.log('✅ 所有功能按钮正常');
    return true;
  } else {
    console.error('❌ 部分功能按钮缺失');
    return false;
  }
};

// 运行所有测试
const runAllTests = () => {
  const results = [
    checkPageLoad(),
    checkSearchForm(),
    checkTable(),
    testSearch(),
    checkButtons()
  ];
  
  const passedTests = results.filter(result => result).length;
  const totalTests = results.length;
  
  console.log(`\n📊 测试结果: ${passedTests}/${totalTests} 通过`);
  
  if (passedTests === totalTests) {
    console.log('🎉 所有功能测试通过！');
  } else {
    console.log('⚠️ 部分功能需要检查');
  }
};

// 自动运行测试
setTimeout(runAllTests, 1000);

// 手动测试函数
window.testUserManagement = {
  runAllTests,
  checkPageLoad,
  checkSearchForm,
  checkTable,
  testSearch,
  checkButtons
};

console.log('💡 您可以使用 window.testUserManagement.runAllTests() 重新运行测试');