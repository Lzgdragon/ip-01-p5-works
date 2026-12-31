// 动态几何构成海报
// 画布：380 × 570
// 风格：包豪斯 / 瑞士极简 / 动态生成
// 图形：矩形、圆形、线条
// 技术：变量、for 循环、frameCount、lerp 插值

let cols = 12;          // 网格列数
let rows = 18;          // 网格行数
let cellW;               // 单元格宽度
let cellH;               // 单元格高度

let circles = [];        // 圆形动画数组
let bars = [];           // 矩形条动画数组
let lines = [];          // 线条动画数组

let phase = 0;           // 动画阶段控制

function setup() {
  createCanvas(380, 570);
  frameRate(30);         // 控制动画流畅度

  // 计算网格单位
  cellW = width / cols;
  cellH = height / rows;

  // 初始化圆形数据：位置、尺寸、出现延迟
  for (let i = 0; i < 9; i++) {
    circles.push({
      x: cellW * 2 + (i % 3) * cellW * 2,
      y: cellH * 3 + floor(i / 3) * cellH * 3,
      maxR: cellW * 1.8,
      delay: i * 12
    });
  }

  // 初始化横向矩形条
  for (let i = 0; i < 5; i++) {
    bars.push({
      x: cellW * 2,
      y: cellH * 9 + i * cellH,
      w: 0,
      maxW: cellW * 9,
      delay: 80 + i * 10
    });
  }

  // 初始化竖向扫描线
  for (let i = 0; i < 14; i++) {
    lines.push({
      x: cellW + i * cellW * 0.8,
      y1: 0,
      y2: 0,
      maxY: height,
      delay: 130 + i * 8
    });
  }
}

function draw() {
  // 背景色：温暖浅灰，瑞士极简质感
  background(245, 242, 235);

  // 绘制底层网格（半透明辅助线）
  drawGrid();

  // 动态绘制圆形系统
  for (let i = 0; i < circles.length; i++) {
    let c = circles[i];
    let t = constrain((frameCount - c.delay) / 40, 0, 1);

    // 使用插值让圆形平滑生长
    let r = lerp(0, c.maxR, easeOut(t));

    noStroke();
    fill(40, 60, 80);
    circle(c.x, c.y, r);

    // 内层白色圆，形成负形
    fill(245, 242, 235);
    circle(c.x, c.y, r * 0.55);

    // 中心深色小圆
    fill(190, 55, 45);
    circle(c.x, c.y, r * 0.18);
  }

  // 动态绘制横向矩形条
  for (let i = 0; i < bars.length; i++) {
    let b = bars[i];
    let t = constrain((frameCount - b.delay) / 50, 0, 1);

    b.w = lerp(0, b.maxW, easeOut(t));

    noStroke();
    if (i % 2 === 0) {
      fill(55, 110, 155);
    } else {
      fill(90, 110, 130);
    }

    rect(b.x, b.y, b.w, cellH * 0.6);
  }

  // 动态绘制竖向扫描线
  for (let i = 0; i < lines.length; i++) {
    let l = lines[i];
    let t = constrain((frameCount - l.delay) / 60, 0, 1);

    l.y2 = lerp(0, l.maxY, easeOut(t));

    stroke(30, 35, 40, 180);
    strokeWeight(0.6);
    line(l.x, l.y1, l.x, l.y2);
  }

  // 标题信息层，始终显示在最上层
  drawHeader();
  drawFooter();

  // 绘制完成后停止增长，保留画面
  if (frameCount > 260) {
    noLoop();
  }
}

// 辅助函数：绘制背景网格
function drawGrid() {
  stroke(210, 208, 202, 120);
  strokeWeight(0.4);

  for (let i = 0; i <= cols; i++) {
    line(i * cellW, 0, i * cellW, height);
  }

  for (let j = 0; j <= rows; j++) {
    line(0, j * cellH, width, j * cellH);
  }
}

// 辅助函数：标题区
function drawHeader() {
  noStroke();
  fill(40, 60, 80);
  textAlign(LEFT, TOP);
  textSize(13);
  text("DYNAMIC COMPOSITION", cellW * 0.8, cellH * 0.6);

  textSize(9);
  fill(90, 100, 110);
  text("380 × 570 / 动态几何构成", cellW * 0.8, cellH * 1.3);
}

// 辅助函数：底部信息条
function drawFooter() {
  noStroke();
  fill(40, 60, 80);
  rect(0, cellH * 17, width, cellH);

  fill(245, 242, 235);
  textSize(10);
  textAlign(LEFT, CENTER);
  text("No. 02 / Bauhaus Motion", cellW * 0.8, cellH * 17.5);

  textAlign(RIGHT, CENTER);
  text("frame: " + frameCount, cellW * 11.2, cellH * 17.5);
}

// 缓动函数：让动画更柔和有美感
function easeOut(t) {
  return 1 - pow(1 - t, 3);
}