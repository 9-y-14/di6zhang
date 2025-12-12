// 全局变量
let waveAnimation = null;
let routeAnimation = null;
let currentColormap = 0;
const colormaps = ['Viridis', 'Plasma', 'Hot', 'Cool', 'Rainbow'];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    init3DChart();
    initWaveChart();
    initRouteChart();
    initSurfaceChart();
});

// 习题1: 3D 柱形图
function init3DChart() {
    const x = [1, 2, 3, 4];
    const y = [1, 2, 3, 4];
    const z = [Math.random() * 15 + 5, Math.random() * 15 + 5, 
               Math.random() * 15 + 5, Math.random() * 15 + 5];
    
    const data = [];
    
    // 为每个柱子创建3D mesh
    const barWidth = 0.3;
    const barDepth = 0.3;
    
    for (let i = 0; i < x.length; i++) {
        const barX = x[i];
        const barY = y[i];
        const barHeight = z[i];
        const barColor = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12'][i];
        
        // 柱子的顶面
        data.push({
            type: 'mesh3d',
            x: [barX - barWidth, barX + barWidth, barX + barWidth, barX - barWidth],
            y: [barY - barDepth, barY - barDepth, barY + barDepth, barY + barDepth],
            z: [barHeight, barHeight, barHeight, barHeight],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            color: barColor,
            opacity: 0.9,
            name: `柱子${i+1}`,
            hoverinfo: 'name+z'
        });
        
        // 柱子的底面
        data.push({
            type: 'mesh3d',
            x: [barX - barWidth, barX + barWidth, barX + barWidth, barX - barWidth],
            y: [barY - barDepth, barY - barDepth, barY + barDepth, barY + barDepth],
            z: [0, 0, 0, 0],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            color: barColor,
            opacity: 0.7,
            showlegend: false,
            hoverinfo: 'none'
        });
        
        // 柱子的四个侧面
        // 前面
        data.push({
            type: 'mesh3d',
            x: [barX - barWidth, barX + barWidth, barX + barWidth, barX - barWidth],
            y: [barY - barDepth, barY - barDepth, barY - barDepth, barY - barDepth],
            z: [0, 0, barHeight, barHeight],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            color: barColor,
            opacity: 0.8,
            showlegend: false,
            hoverinfo: 'none'
        });
        
        // 后面
        data.push({
            type: 'mesh3d',
            x: [barX - barWidth, barX + barWidth, barX + barWidth, barX - barWidth],
            y: [barY + barDepth, barY + barDepth, barY + barDepth, barY + barDepth],
            z: [0, 0, barHeight, barHeight],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            color: barColor,
            opacity: 0.8,
            showlegend: false,
            hoverinfo: 'none'
        });
        
        // 左面
        data.push({
            type: 'mesh3d',
            x: [barX - barWidth, barX - barWidth, barX - barWidth, barX - barWidth],
            y: [barY - barDepth, barY + barDepth, barY + barDepth, barY - barDepth],
            z: [0, 0, barHeight, barHeight],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            color: barColor,
            opacity: 0.8,
            showlegend: false,
            hoverinfo: 'none'
        });
        
        // 右面
        data.push({
            type: 'mesh3d',
            x: [barX + barWidth, barX + barWidth, barX + barWidth, barX + barWidth],
            y: [barY - barDepth, barY + barDepth, barY + barDepth, barY - barDepth],
            z: [0, 0, barHeight, barHeight],
            i: [0, 0],
            j: [1, 2],
            k: [2, 3],
            color: barColor,
            opacity: 0.8,
            showlegend: false,
            hoverinfo: 'none'
        });
    }
    
    const layout = {
        title: {
            text: '3D 柱形图',
            font: { size: 16 }
        },
        scene: {
            xaxis: { 
                title: 'X轴', 
                range: [0, 5],
                gridcolor: '#e5e7eb',
                showgrid: true,
                gridwidth: 1,
                zeroline: true,
                zerolinecolor: '#9ca3af',
                zerolinewidth: 2
            },
            yaxis: { 
                title: 'Y轴', 
                range: [0, 5],
                gridcolor: '#e5e7eb',
                showgrid: true,
                gridwidth: 1,
                zeroline: true,
                zerolinecolor: '#9ca3af',
                zerolinewidth: 2
            },
            zaxis: { 
                title: 'Z轴', 
                range: [0, Math.max(...z) + 5],
                gridcolor: '#e5e7eb',
                showgrid: true,
                gridwidth: 1,
                zeroline: true,
                zerolinecolor: '#9ca3af',
                zerolinewidth: 2
            },
            camera: {
                eye: { 
                    x: 2.5 * Math.cos(Math.PI / 4),  // 方位角45°的x分量
                    y: 2.5 * Math.sin(Math.PI / 4),  // 方位角45°的y分量  
                    z: 2.5 * Math.tan(Math.PI / 6)   // 仰角30°的z分量
                }
            },
            bgcolor: 'rgba(240, 240, 240, 0.1)'
        },
        margin: { t: 40, b: 0, l: 0, r: 0 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        showlegend: true,
        legend: {
            x: 0,
            y: 1,
            bgcolor: 'rgba(255, 255, 255, 0.8)'
        }
    };
    
    const config = {
        responsive: true,
        displayModeBar: false
    };
    
    Plotly.newPlot('chart3d', data, layout, config);
}

function regenerate3DChart() {
    // 重新调用初始化函数来重新生成柱状图
    init3DChart();
}

function animate3DChart() {
    const chartDiv = document.getElementById('chart3d');
    const baseDistance = 2.5;
    const baseElevation = Math.tan(Math.PI / 6); // 30度仰角
    
    // 创建旋转动画：从原始视角旋转到不同的方位角
    Plotly.animate('chart3d', {
        layout: {
            scene: {
                camera: {
                    eye: { 
                        x: baseDistance * Math.cos(3 * Math.PI / 4),  // 方位角135°
                        y: baseDistance * Math.sin(3 * Math.PI / 4), 
                        z: baseDistance * baseElevation 
                    }
                }
            }
        }
    }, {
        transition: {
            duration: 2000,
            easing: 'cubic-in-out'
        },
        frame: {
            duration: 2000
        }
    });
    
    setTimeout(() => {
        Plotly.animate('chart3d', {
            layout: {
                scene: {
                    camera: {
                        eye: { 
                            x: baseDistance * Math.cos(Math.PI / 4),  // 回到方位角45°
                            y: baseDistance * Math.sin(Math.PI / 4), 
                            z: baseDistance * baseElevation 
                        }
                    }
                }
            }
        }, {
            transition: {
                duration: 2000,
                easing: 'cubic-in-out'
            },
            frame: {
                duration: 2000
            }
        });
    }, 2100);
}

// 习题2: 衰减正弦波动画
function initWaveChart() {
    const t = [];
    const y = [];
    
    for (let i = 0; i <= 100; i++) {
        t.push(i * 0.1);
        y.push(Math.exp(-0.05 * t[i]) * Math.sin(2 * Math.PI * t[i]));
    }
    
    const trace = {
        x: t,
        y: y,
        type: 'scatter',
        mode: 'lines',
        name: '衰减正弦波',
        line: {
            color: '#10b981',
            width: 3
        }
    };
    
    const layout = {
        title: '衰减正弦波',
        xaxis: {
            title: '时间 (t)',
            gridcolor: '#e5e7eb',
            showgrid: true,
            gridwidth: 1,
            zeroline: true,
            zerolinecolor: '#9ca3af',
            zerolinewidth: 2
        },
        yaxis: {
            title: '振幅',
            gridcolor: '#e5e7eb',
            showgrid: true,
            gridwidth: 1,
            zeroline: true,
            zerolinecolor: '#9ca3af',
            zerolinewidth: 2,
            range: [-1.2, 1.2]
        },
        margin: { t: 30, b: 50, l: 60, r: 20 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(249, 250, 251, 0.5)'
    };
    
    const config = {
        responsive: true,
        displayModeBar: false
    };
    
    Plotly.newPlot('waveChart', [trace], layout, config);
}

function startWaveAnimation() {
    if (waveAnimation) {
        clearInterval(waveAnimation);
    }
    
    let frame = 0;
    const maxFrames = 100;
    
    waveAnimation = setInterval(() => {
        const t = [];
        const y = [];
        const phase = (frame / maxFrames) * 2 * Math.PI;
        
        for (let i = 0; i <= 100; i++) {
            t.push(i * 0.1);
            y.push(Math.exp(-0.05 * t[i]) * Math.sin(2 * Math.PI * t[i] - phase));
        }
        
        Plotly.update('waveChart', {
            x: [t],
            y: [y]
        });
        
        frame++;
        if (frame >= maxFrames) {
            frame = 0;
        }
    }, 50);
}

function resetWaveAnimation() {
    if (waveAnimation) {
        clearInterval(waveAnimation);
        waveAnimation = null;
    }
    initWaveChart();
}

// 习题3: 北京到吉隆坡航线图
function initRouteChart() {
    // 城市坐标 (经纬度)
    const beijing = { lat: 39.9042, lng: 116.4074, name: '北京' };
    const kualaLumpur = { lat: 3.1390, lng: 101.6869, name: '吉隆坡' };
    
    // 创建航线点
    const routeLats = [beijing.lat, kualaLumpur.lat];
    const routeLngs = [beijing.lng, kualaLumpur.lng];
    
    // 创建曲线路径 (模拟大圆航线)
    const curveLats = [];
    const curveLngs = [];
    const numPoints = 50;
    
    for (let i = 0; i <= numPoints; i++) {
        const t = i / numPoints;
        const lat = beijing.lat + (kualaLumpur.lat - beijing.lat) * t;
        const lng = beijing.lng + (kualaLumpur.lng - beijing.lng) * t;
        
        // 添加曲率效果
        const curveHeight = Math.sin(t * Math.PI) * 10;
        curveLats.push(lat + curveHeight);
        curveLngs.push(lng);
    }
    
    const cities = {
        type: 'scattergeo',
        mode: 'markers+text',
        text: [beijing.name, kualaLumpur.name],
        textfont: { size: 14, color: '#1f2937', weight: 'bold' },
        textposition: ['top center', 'bottom center'],
        lon: [beijing.lng, kualaLumpur.lng],
        lat: [beijing.lat, kualaLumpur.lat],
        marker: {
            size: 15,
            color: ['#ef4444', '#3b82f6'],
            symbol: 'circle',
            line: { width: 2, color: '#ffffff' }
        },
        name: '城市',
        hoverinfo: 'text'
    };
    
    
    
    const route = {
        type: 'scattergeo',
        mode: 'lines',
        lon: curveLngs,
        lat: curveLats,
        line: {
            width: 4,
            color: '#10b981'
        },
        name: '航线'
    };
    
    const layout = {
        title: '北京→吉隆坡航线图',
        geo: {
            scope: 'asia',
            projection: { type: 'natural earth' },
            showland: true,
            landcolor: '#f8fafc',
            showocean: true,
            oceancolor: '#e0f2fe',
            showcountries: true,
            countrycolor: '#e5e7eb',
            coastlinecolor: '#9ca3af',
            center: { lat: 25, lon: 110 },
            projection: { scale: 1.2 },
            showframe: true,
            framewidth: 2,
            framecolor: '#9ca3af',
            showgrid: true,
            gridcolor: '#d1d5db',
            gridwidth: 1,
            lonaxis: {
                showgrid: true,
                gridcolor: '#d1d5db',
                gridwidth: 1,
                tickmode: 'array',
                tickvals: [80, 90, 100, 110, 120, 130],
                ticktext: ['80°E', '90°E', '100°E', '110°E', '120°E', '130°E'],
                tickfont: { size: 12, color: '#374151', family: 'Arial' },
                showline: true,
                linecolor: '#9ca3af',
                linewidth: 1
            },
            lataxis: {
                showgrid: true,
                gridcolor: '#d1d5db',
                gridwidth: 1,
                tickmode: 'array',
                tickvals: [0, 10, 20, 30, 40],
                ticktext: ['0°N', '10°N', '20°N', '30°N', '40°N'],
                tickfont: { size: 12, color: '#374151', family: 'Arial' },
                showline: true,
                linecolor: '#9ca3af',
                linewidth: 1
            }
        },
        margin: { t: 30, b: 50, l: 60, r: 50 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };
    
    const config = {
        responsive: true,
        displayModeBar: false
    };
    
    // 添加经纬度标注点
    const gridLabels = [];
    
    // 经度标注
    const longitudes = [80, 90, 100, 110, 120, 130];
    for (let lon of longitudes) {
        gridLabels.push({
            type: 'scattergeo',
            mode: 'text',
            text: [`${lon}°E`],
            lon: [lon],
            lat: [-2], // 稍微在地图下方
            textfont: { size: 10, color: '#374151' },
            showlegend: false,
            hoverinfo: 'none'
        });
    }
    
    // 纬度标注
    const latitudes = [0, 10, 20, 30, 40];
    for (let lat of latitudes) {
        gridLabels.push({
            type: 'scattergeo',
            mode: 'text',
            text: [`${lat}°N`],
            lon: [65], // 稍微在地图左侧
            lat: [lat],
            textfont: { size: 10, color: '#374151' },
            showlegend: false,
            hoverinfo: 'none'
        });
    }
    
    const allData = [route, cities, ...gridLabels];
    Plotly.newPlot('routeChart', allData, layout, config);
}

function showRouteDetails() {
    const beijing = { lat: 39.9042, lng: 116.4074, name: '北京' };
    const kualaLumpur = { lat: 3.1390, lng: 101.6869, name: '吉隆坡' };
    const distance = 4345; // 北京到吉隆坡的大概距离 (公里)
    const flightTime = '6小时30分钟';
    
    const modal = document.createElement('div');
    modal.className = 'modal fade show';
    modal.style.display = 'block';
    modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
    
    modal.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">航线详情</h5>
                    <button type="button" class="btn-close" onclick="this.closest('.modal').remove()"></button>
                </div>
                <div class="modal-body">
                    <div class="row mb-3">
                        <div class="col-12">
                            <h6 class="text-primary"><i class="fas fa-route"></i> 航线信息</h6>
                            <p class="mb-2"><strong>${beijing.name} → ${kualaLumpur.name}</strong></p>
                        </div>
                    </div>
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <h6 class="text-danger"><i class="fas fa-map-marker-alt"></i> ${beijing.name}</h6>
                            <p class="mb-1"><strong>纬度:</strong> ${beijing.lat.toFixed(4)}°N</p>
                            <p class="mb-1"><strong>经度:</strong> ${beijing.lng.toFixed(4)}°E</p>
                        </div>
                        <div class="col-md-6">
                            <h6 class="text-primary"><i class="fas fa-map-marker-alt"></i> ${kualaLumpur.name}</h6>
                            <p class="mb-1"><strong>纬度:</strong> ${kualaLumpur.lat.toFixed(4)}°N</p>
                            <p class="mb-1"><strong>经度:</strong> ${kualaLumpur.lng.toFixed(4)}°E</p>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-6">
                            <h6 class="text-success"><i class="fas fa-ruler"></i> 距离</h6>
                            <p>${distance} 公里</p>
                        </div>
                        <div class="col-6">
                            <h6 class="text-warning"><i class="fas fa-clock"></i> 飞行时间</h6>
                            <p>${flightTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function animateRoute() {
    if (routeAnimation) {
        clearInterval(routeAnimation);
    }
    
    let pointIndex = 0;
    const maxPoints = 50;
    
    routeAnimation = setInterval(() => {
        // 在这里可以添加飞机沿航线移动的动画
        pointIndex = (pointIndex + 1) % maxPoints;
    }, 100);
}

// 习题4: 3D 曲面图
function initSurfaceChart() {
    const size = 30;
    const xValues = [];
    const yValues = [];
    const zValues = [];
    
    // 创建 x 和 y 坐标数组
    for (let i = 0; i < size; i++) {
        xValues.push((i - size/2) * 0.3);
        yValues.push((i - size/2) * 0.3);
    }
    
    // 创建 z 数据矩阵
    for (let i = 0; i < size; i++) {
        zValues[i] = [];
        for (let j = 0; j < size; j++) {
            const x = xValues[i];
            const y = yValues[j];
            
            // 简化的 Peaks 函数
            zValues[i][j] = 3 * (1 - x) * (1 - x) * Math.exp(-(x * x) - (y + 1) * (y + 1)) 
                           - 10 * (x/5 - x*x*x - y*y*y*y*y) * Math.exp(-x*x - y*y)
                           - 1/3 * Math.exp(-(x + 1) * (x + 1) - y*y);
        }
    }
    
    const data = [{
        type: 'surface',
        x: xValues,
        y: yValues,
        z: zValues,
        colorscale: [
            [0, '#440154'],
            [0.25, '#31688e'],
            [0.5, '#35b779'],
            [0.75, '#fde725'],
            [1, '#440154']
        ],
        colorbar: {
            title: 'Z值',
            titleside: 'right',
            thickness: 20
        }
    }];
    
    const layout = {
        title: {
            text: '3D 曲面图 (Peaks 函数)',
            font: { size: 16 }
        },
        scene: {
            xaxis: { 
                title: 'X轴',
                gridcolor: '#e5e7eb',
                showgrid: true,
                gridwidth: 1,
                zeroline: true,
                zerolinecolor: '#9ca3af',
                zerolinewidth: 2
            },
            yaxis: { 
                title: 'Y轴',
                gridcolor: '#e5e7eb',
                showgrid: true,
                gridwidth: 1,
                zeroline: true,
                zerolinecolor: '#9ca3af',
                zerolinewidth: 2
            },
            zaxis: { 
                title: 'Z轴',
                gridcolor: '#e5e7eb',
                showgrid: true,
                gridwidth: 1,
                zeroline: true,
                zerolinecolor: '#9ca3af',
                zerolinewidth: 2
            },
            camera: {
                eye: { 
                    x: 2.5 * Math.cos(Math.PI / 4),  // 方位角45°的x分量
                    y: 2.5 * Math.sin(Math.PI / 4),  // 方位角45°的y分量  
                    z: 2.5 * Math.tan(Math.PI / 6)   // 仰角30°的z分量
                }
            },
            bgcolor: 'rgba(240, 240, 240, 0.1)'
        },
        margin: { t: 40, b: 0, l: 0, r: 0 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)'
    };
    
    const config = {
        responsive: true,
        displayModeBar: false
    };
    
    Plotly.newPlot('surfaceChart', data, layout, config);
}

function rotateSurface() {
    const baseDistance = 2.5;
    const baseElevation = Math.tan(Math.PI / 6); // 30度仰角
    const angles = [
        { // 原始视角：方位角45°，仰角30°
            x: baseDistance * Math.cos(Math.PI / 4), 
            y: baseDistance * Math.sin(Math.PI / 4), 
            z: baseDistance * baseElevation 
        },
        { // 方位角135°，仰角30°
            x: baseDistance * Math.cos(3 * Math.PI / 4), 
            y: baseDistance * Math.sin(3 * Math.PI / 4), 
            z: baseDistance * baseElevation 
        },
        { // 方位角225°，仰角30°
            x: baseDistance * Math.cos(5 * Math.PI / 4), 
            y: baseDistance * Math.sin(5 * Math.PI / 4), 
            z: baseDistance * baseElevation 
        },
        { // 方位角315°，仰角30°
            x: baseDistance * Math.cos(7 * Math.PI / 4), 
            y: baseDistance * Math.sin(7 * Math.PI / 4), 
            z: baseDistance * baseElevation 
        }
    ];
    
    let currentAngle = 0;
    
    const rotate = () => {
        Plotly.animate('surfaceChart', {
            layout: {
                scene: {
                    camera: {
                        eye: angles[currentAngle]
                    }
                }
            }
        }, {
            transition: {
                duration: 1500,
                easing: 'cubic-in-out'
            },
            frame: {
                duration: 1500
            }
        });
        
        currentAngle = (currentAngle + 1) % angles.length;
    };
    
    rotate();
}

function changeColormap() {
    currentColormap = (currentColormap + 1) % colormaps.length;
    const colorscale = colormaps[currentColormap];
    
    const update = {
        colorscale: colorscale
    };
    
    Plotly.restyle('surfaceChart', update, [0]);
}

// 响应式处理
window.addEventListener('resize', function() {
    Plotly.Plots.resize('chart3d');
    Plotly.Plots.resize('waveChart');
    Plotly.Plots.resize('routeChart');
    Plotly.Plots.resize('surfaceChart');
});

// 添加平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 页面可见性变化时的处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面隐藏时停止动画
        if (waveAnimation) {
            clearInterval(waveAnimation);
        }
        if (routeAnimation) {
            clearInterval(routeAnimation);
        }
    } else {
        // 页面显示时可以根据需要恢复动画
    }
});