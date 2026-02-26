function getCurrentSeconds() {
  return Math.round(new Date().getTime() / 1000.0);
}

function stripSpaces(str) {
  return str.replace(/\s/g, '');
}

function truncateTo(str, digits) {
  if (str.length <= digits) {
    return str;
  }
  return str.slice(-digits);
}

function parseURLSearch(search) {
  if (!search) return {};
  const queryParams = search.substr(1).split('&').reduce(function (q, query) {
    const chunks = query.split('=');
    const key = chunks[0];
    let value = decodeURIComponent(chunks[1]);
    value = isNaN(Number(value)) ? value : Number(value);
    return (q[key] = value, q);
  }, {});
  return queryParams;
}

// 状态与 DOM 相关
const state = {
  secret_key: 'JBSWY3DPEHPK3PXP',
  digits: 6,
  period: 30,
  algorithm: 'SHA1',
  updatingIn: 30,
  token: ''
};

const dom = {
  secretInput: document.getElementById('secret_key'),
  digitsInput: document.getElementById('digits'),
  periodInput: document.getElementById('period'),
  updatingSpan: document.getElementById('updating_in_span'),
  progressBar: document.getElementById('progress_bar'),
  tokenDisplay: document.getElementById('token'),
  clipboardButton: document.getElementById('clipboard-button')
};

// 初始化状态
function initStateFromUrl() {
  const hashKey = document.location.hash.replace(/[#\/]+/, '');
  if (hashKey.length > 0) {
    state.secret_key = hashKey;
  }

  const queryParams = parseURLSearch(window.location.search);
  if (queryParams.key) state.secret_key = queryParams.key;
  if (queryParams.digits) state.digits = queryParams.digits;
  if (queryParams.period) state.period = queryParams.period;
  if (queryParams.algorithm) state.algorithm = queryParams.algorithm;
}

// 绑定 DOM 并设置初始值
function initDomValues() {
  dom.secretInput.value = state.secret_key;
  dom.digitsInput.value = state.digits;
  dom.periodInput.value = state.period;
  dom.progressBar.max = state.period;
}

// 事件监听与数据绑定
function initEventListeners() {
  dom.secretInput.addEventListener('input', (e) => {
    state.secret_key = e.target.value;
    update();
  });
  
  dom.digitsInput.addEventListener('input', (e) => {
    state.digits = parseInt(e.target.value) || 6;
    update();
  });
  
  dom.periodInput.addEventListener('input', (e) => {
    const p = parseInt(e.target.value);
    state.period = isNaN(p) || p <= 0 ? 30 : p;
    dom.progressBar.max = state.period;
    update();
  });

  dom.clipboardButton.addEventListener('click', () => {
    if (state.token) {
      navigator.clipboard.writeText(state.token).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    }
  });
}

function getTOTPObject() {
  return new OTPAuth.TOTP({
    algorithm: state.algorithm,
    digits: state.digits,
    period: state.period,
    secret: OTPAuth.Secret.fromBase32(stripSpaces(state.secret_key)),
  });
}

function update() {
  try {
    const totp = getTOTPObject();
    state.token = truncateTo(totp.generate(), state.digits);
  } catch (e) {
    state.token = "Invalid Secret!";
  }
  
  state.updatingIn = state.period - (getCurrentSeconds() % state.period);
  
  // 更新 DOM 显示
  dom.tokenDisplay.textContent = state.token;
  dom.updatingSpan.textContent = `Updating in ${state.updatingIn} seconds`;
  dom.progressBar.value = state.updatingIn;
}

// App 启动入口
function startApp() {
  initStateFromUrl();
  initDomValues();
  initEventListeners();
  update();
  
  setInterval(update, 1000);
}

// 等待 DOM 结构加载完成后运行
document.addEventListener("DOMContentLoaded", startApp);
