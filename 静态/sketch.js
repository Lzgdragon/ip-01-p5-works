function setup() {
  // 把画布挂到 #sketch-holder 容器里，便于 CSS 居中
  let cnv = createCanvas(380, 570);
  cnv.parent("sketch-holder");
  noLoop();
}

function draw() {
  // 背景：瑞士极简浅灰
  background(245, 242, 235);

  // 主色变量
  let bgDark = color(40, 60, 80);
  let bgMid = color(90, 110, 130);
  let accentRed = color(190, 55, 45);
  let accentBlue = color(55, 110, 155);
  let lineColor = color(30, 35, 40);

  // 基础网格参数
  let col = 12;
  let row = 18;
  let cellW = width / col;
  let cellH = height / row;

  // 1. 隐藏结构网格（增强秩序感）
  stroke(210, 208, 202, 180);
  strokeWeight(0.5);
  for (let i = 0; i <= col; i++) {
    line(i * cellW, 0, i * cellW, height);
  }
  for (let j = 0; j <= row; j++) {
    line(0, j * cellH, width, j * cellH);
  }

  // 2. 左侧纵向主色带
  noStroke();
  fill(bgDark);
  rect(0, 0, cellW * 2, height);

  // 3. 右侧大面积几何模块
  fill(bgMid);
  rect(cellW * 2, cellH * 2, cellW * 6, cellH * 5);

  fill(accentRed);
  rect(cellW * 8, cellH * 2, cellW * 2, cellH * 5);

  fill(255);
  rect(cellW * 10, cellH * 2, cellW * 2, cellH * 5);

  // 4. 圆形系统：主圆 + 小圆节奏
  noStroke();
  fill(accentBlue);
  circle(cellW * 5, cellH * 4.5, cellW * 3.2);

  fill(245, 242, 235);
  circle(cellW * 5, cellH * 4.5, cellW * 1.6);

  fill(bgDark);
  circle(cellW * 5, cellH * 4.5, cellW * 0.6);

  // 小圆点阵
  fill(accentRed);
  for (let i = 0; i < 6; i++) {
    let x = cellW * 2.5 + i * cellW;
    let y = cellH * 9;
    let d = cellW * 0.35 + (i % 2) * 6;
    circle(x, y, d);
  }

  // 5. 横线节奏带
  stroke(lineColor);
  strokeWeight(1.2);
  for (let j = 0; j < 5; j++) {
    let y = cellH * 11 + j * cellH;
    line(cellW * 2, y, cellW * 12, y);
  }

  // 6. 矩形重复模块
  noStroke();
  for (let i = 0; i < 8; i++) {
    let x = cellW * 2 + i * cellW;
    let y = cellH * 13;
    let w = cellW * 0.7;
    let h = cellH * 3;

    if (i % 3 === 0) {
      fill(bgDark);
    } else if (i % 3 === 1) {
      fill(accentBlue);
    } else {
      fill(accentRed);
    }

    rect(x, y, w, h);
  }

  // 7. 右侧细竖线阵列
  stroke(120, 135, 150);
  strokeWeight(0.8);
  for (let i = 0; i < 6; i++) {
    let x = cellW * 9 + i * cellW * 0.6;
    line(x, cellH * 11, x, cellH * 16);
  }

  // 8. 标题文字系统
  noStroke();
  textAlign(LEFT, TOP);

  // 左侧深色色带内的文字：按可用宽度自动收缩字号，避免溢出到浅色背景上而看不清
  let bandPad = cellW * 0.45;
  let bandW = cellW * 2 - bandPad * 2;

  fill(245, 242, 235);
  let s = 13;
  textSize(s);
  while (textWidth("ORDRE") > bandW && s > 6) {
    s -= 0.5;
    textSize(s);
  }
  text("ORDRE", bandPad, cellH * 0.6);

  fill(180, 190, 200);
  s = 9;
  textSize(s);
  while (textWidth("COMPOSITION") > bandW && s > 5) {
    s -= 0.5;
    textSize(s);
  }
  text("COMPOSITION", bandPad, cellH * 1.35);
  text("秩序构成", bandPad, cellH * 1.75);

  // 主标题
  fill(lineColor);
  textAlign(LEFT, BOTTOM);
  textSize(22);
  text("Raster", cellW * 2.15, cellH * 1.75);

  // 说明文字：放在中部色块内，按色块宽度自动缩放
  noStroke();
  fill(228, 224, 216);
  textAlign(LEFT, TOP);
  let capX = cellW * 2.2;
  let capW = cellW * 8 - capX - cellW * 0.3;
  let capSize = 9;
  textSize(capSize);
  while (textWidth("Grid / Circle / Line / Rectangle") > capW && capSize > 5) {
    capSize -= 0.5;
    textSize(capSize);
  }
  text("Grid / Circle / Line / Rectangle", capX, cellH * 2.55);

  // 9. 底部编号信息条
  noStroke();
  fill(bgDark);
  rect(0, cellH * 17, width, cellH);

  fill(245, 242, 235);
  textSize(10);
  textAlign(LEFT, CENTER);
  text("No. 01 / 秩序构成", cellW * 0.8, cellH * 17.5);

  textAlign(RIGHT, CENTER);
  text("380 × 570", cellW * 11.2, cellH * 17.5);
}