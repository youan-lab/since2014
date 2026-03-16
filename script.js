// 初始化图标
lucide.createIcons();

// 业务服务数据
const services = [
    {
        icon: 'database',
        title: '财政预算管理一体化系统运维',
        description: '为各级财政部门提供预算一体化系统的专业运维服务，确保系统稳定运行',
        color: 'linear-gradient(135deg, #3b82f6, #2563eb)'
    },
    {
        icon: 'building-2',
        title: '用友全系产品',
        description: '提供用友NC、U8、T3等全系列产品实施、开发、运维服务',
        color: 'linear-gradient(135deg, #22c55e, #16a34a)'
    },
    {
        icon: 'file-text',
        title: '电子会计账簿',
        description: '符合国家会计信息化要求的电子账簿系统，提升核算效率',
        color: 'linear-gradient(135deg, #a855f7, #9333ea)'
    },
    {
        icon: 'clipboard-check',
        title: '资产清查服务',
        description: '专业的资产清查团队，提供全面的资产盘点、核实、评估服务',
        color: 'linear-gradient(135deg, #f97316, #ea580c)'
    },
    {
        icon: 'trending-up',
        title: '资产管理系统',
        description: '全生命周期资产管理解决方案，实现资产信息化、智能化管理',
        color: 'linear-gradient(135deg, #ec4899, #db2777)'
    },
    {
        icon: 'users',
        title: '协同办公系统',
        description: '提升办公效率的协同办公解决方案，实现工作流程自动化',
        color: 'linear-gradient(135deg, #6366f1, #4f46e5)'
    },
    {
        icon: 'shield',
        title: '绩效评价服务',
        description: '科学的绩效评价体系，帮助提升管理水平和决策质量',
        color: 'linear-gradient(135deg, #14b8a6, #0d9488)'
    }
];

// 成功案例数据
const cases = [
    {
        title: '泰和环保资产清查服务',
        client: '泰和县环境保护局',
        industry: '环境保护',
        year: '2023',
        description: '为泰和县环境保护局提供全面资产清查服务，包括固定资产盘点、资产价值评估、资产台账建立等。通过专业的清查服务，帮助客户实现了资产管理的规范化、信息化，提高了资产使用效益。',
        results: ['完成固定资产盘点1000余件', '建立完整的资产台账系统'],
        services: ['资产清查', '资产评估', '台账建立']
    },
    {
        title: '吉水公安资产清查服务',
        client: '吉水县公安局',
        industry: '公共安全',
        year: '2023',
        description: '为吉水县公安局提供专业的资产清查服务，涵盖各类警用设备、办公设备、不动产等资产类型。通过细致的盘点和专业的分析，为公安机关的资产管理提供了科学依据，提升了资产配置效率。',
        results: ['盘点警用设备800余套', '优化资产配置方案15项'],
        services: ['资产清查', '资产配置优化', '管理咨询']
    },
    {
        title: '江西省预算一体化系统运维服务',
        client: '江西省财政厅',
        industry: '政府部门',
        year: '2022-2024',
        description: '为江西省财政预算一体化系统提供全面的运维服务，包括系统监控、故障处理、功能优化、用户培训等。确保系统的稳定运行，为全省财政预算管理提供强有力的技术支撑。',
        results: ['系统可用性达到99.9%', '年度故障响应时间平均小于30分钟'],
        services: ['系统运维', '技术支持', '用户培训']
    },
    {
        title: '用友NC系统实施项目',
        client: '某大型国有企业',
        industry: '制造业',
        year: '2022',
        description: '为客户实施用友NC财务管理系统，涵盖财务核算、预算管理、资金管理等模块。通过专业的实施服务，帮助客户实现了财务管理的数字化、智能化转型。',
        results: ['完成系统模块实施8个', '财务处理效率提升40%'],
        services: ['用友NC实施', '财务系统', '业务集成']
    },
    {
        title: '电子会计账簿建设',
        client: '某事业单位',
        industry: '事业单位',
        year: '2023',
        description: '为客户搭建电子会计账簿系统，实现会计凭证、账簿、报表的电子化管理。符合国家会计信息化要求，提高了会计核算效率和数据安全性。',
        results: ['完成历史凭证电子化2万余份', '会计核算效率提升60%'],
        services: ['电子账簿', '会计信息化', '数据安全']
    },
    {
        title: '协同办公系统建设',
        client: '某政府机关',
        industry: '政府部门',
        year: '2022-2023',
        description: '为客户部署协同办公系统，实现公文流转、会议管理、日程安排、任务跟踪等功能。通过信息化手段提升了机关办公效率和工作协同能力。',
        results: ['系统用户覆盖全单位300余人', '会议组织效率提升50%'],
        services: ['协同办公', '流程管理', '移动办公']
    },
    {
        title: '资产管理系统建设',
        client: '某医疗机构',
        industry: '医疗卫生',
        year: '2023',
        description: '为医疗机构建设专业的资产管理系统，涵盖医疗设备、办公设备、不动产等资产类型。实现了资产的全生命周期管理，提高了资产使用效率和经济效益。',
        results: ['管理医疗设备1500余台', '设备利用率提升25%'],
        services: ['资产系统', '医疗设备管理', '全生命周期']
    },
    {
        title: '绩效评价咨询服务',
        client: '某政府部门',
        industry: '政府部门',
        year: '2023',
        description: '为客户提供绩效评价咨询服务，包括绩效指标体系设计、绩效数据采集、绩效分析报告等。帮助客户建立科学的绩效评价体系，提升管理水平和决策质量。',
        results: ['设计绩效指标56项', '管理效率提升30%'],
        services: ['绩效评价', '指标体系', '管理咨询']
    }
];

// 政策文件数据
const policies = [
    {
        id: 1,
        title: '行政事业性国有资产管理条例',
        source: '国务院',
        date: '2024-03-01',
        summary: '规范行政事业性国有资产管理，优化资源配置，提高资产使用效益',
        content: '《行政事业性国有资产管理条例》是为加强行政事业性国有资产管理，规范资产配置、使用、处置等行为，保障行政事业单位履行职能和事业发展需要制定的条例。条例明确了资产管理体制、配置标准、使用管理、处置程序等关键环节，要求行政事业单位建立健全资产管理制度，提高资产使用效益，防止国有资产流失。',
        category: '中央'
    },
    {
        id: 2,
        title: '行政事业单位资产清查核实管理办法',
        source: '财政部',
        date: '2024-02-15',
        summary: '规范行政事业单位资产清查核实工作，确保资产真实完整',
        content: '《行政事业单位资产清查核实管理办法》旨在规范行政事业单位资产清查核实工作，确保资产账实相符、账证相符、账账相符。办法明确了资产清查的范围、程序、方法和要求，规定了资产盘盈、盘亏、报废、毁损等情形的处理程序，要求各单位定期开展资产清查，及时发现和处理资产管理中存在的问题。',
        category: '中央'
    },
    {
        id: 3,
        title: '江西省行政事业单位国有资产管理办法',
        source: '江西省人民政府',
        date: '2024-01-20',
        summary: '加强江西省行政事业单位国有资产管理，提高资产使用效益',
        content: '《江西省行政事业单位国有资产管理办法》是根据国家有关法律法规，结合本省实际制定的办法。办法明确了江西省行政事业单位国有资产的管理体制、配置标准、使用管理、处置程序等内容，要求各单位建立健全资产管理制度，加强资产信息化建设，实现资产全生命周期管理，提高资产使用效益。',
        category: '江西省'
    },
    {
        id: 4,
        title: '关于进一步加强行政事业单位固定资产管理的通知',
        source: '江西省财政厅',
        date: '2024-03-10',
        summary: '强化固定资产全生命周期管理，提高资产配置使用效率',
        content: '《关于进一步加强行政事业单位固定资产管理的通知》要求各单位强化固定资产全生命周期管理，严格执行配置标准，规范采购程序，加强使用管理，规范处置行为。通知强调要推进固定资产信息化建设，建立资产台账，定期开展资产清查，确保资产安全完整、高效使用。同时要求建立健全资产管理责任制，明确管理人员职责。',
        category: '江西省'
    },
    {
        id: 5,
        title: '行政事业单位国有资产报告制度',
        source: '财政部',
        date: '2024-02-28',
        summary: '建立健全国有资产报告制度，规范资产报告编制和报送',
        content: '《行政事业单位国有资产报告制度》要求各单位建立健全国有资产报告制度，定期编制和报送资产报告。制度明确了资产报告的内容、格式、编制要求和报送程序，要求各单位确保报告数据真实、准确、完整。资产报告是反映单位资产管理状况的重要依据，对于加强资产管理、提高决策水平具有重要意义。',
        category: '中央'
    }
];

// 渲染业务服务
function renderServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    if (!servicesGrid) return;

    servicesGrid.innerHTML = services.map(service => `
        <div class="service-card">
            <div class="service-icon" style="background: ${service.color}">
                <i data-lucide="${service.icon}"></i>
            </div>
            <h3 class="service-title">${service.title}</h3>
            <p class="service-description">${service.description}</p>
        </div>
    `).join('');

    lucide.createIcons();
}

// 渲染成功案例
function renderCases() {
    const casesGrid = document.getElementById('casesGrid');
    if (!casesGrid) return;

    casesGrid.innerHTML = cases.map(item => `
        <div class="case-card">
            <div class="case-content">
                <div class="case-header">
                    <span class="case-tag">${item.industry}</span>
                    <span class="case-year">${item.year}</span>
                </div>
                <h3 class="case-title">${item.title}</h3>
                <p class="case-client">${item.client}</p>
                <p class="case-description">${item.description}</p>
                <div class="case-services">
                    ${item.services.map(s => `<span class="case-service">${s}</span>`).join('')}
                </div>
            </div>
            <div class="case-footer">
                <span class="case-result">${item.results[0]}</span>
                <i data-lucide="chevron-right" class="case-arrow"></i>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

// 渲染政策文件
function renderPolicies() {
    const policiesGrid = document.getElementById('policiesGrid');
    if (!policiesGrid) return;

    policiesGrid.innerHTML = policies.map(policy => `
        <div class="policy-card" data-id="${policy.id}">
            <div class="policy-header">
                <span class="policy-tag">${policy.category}</span>
                <span class="policy-date">${policy.date}</span>
            </div>
            <h3 class="policy-title">${policy.title}</h3>
            <p class="policy-source">${policy.source}</p>
            <p class="policy-summary">${policy.summary}</p>
        </div>
    `).join('');
}

// 打开政策弹窗
function openPolicyModal(policyId) {
    const policy = policies.find(p => p.id === policyId);
    if (!policy) return;

    const modal = document.getElementById('policyModal');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalSource = document.getElementById('modalSource');
    const modalContent = document.getElementById('modalContent');

    if (modalCategory) modalCategory.textContent = policy.category;
    if (modalTitle) modalTitle.textContent = policy.title;
    if (modalSource) modalSource.textContent = `${policy.source} · ${policy.date}`;
    if (modalContent) modalContent.textContent = policy.content;

    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// 关闭政策弹窗
function closePolicyModal() {
    const modal = document.getElementById('policyModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// 初始化事件监听
function initEventListeners() {
    // 电话号码显示/隐藏
    const phoneButton = document.getElementById('phoneButton');
    const phoneNumber = document.getElementById('phoneNumber');

    if (phoneButton && phoneNumber) {
        phoneButton.addEventListener('click', () => {
            phoneNumber.classList.toggle('hidden');
        });
    }

    // 移动端菜单切换
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
    }

    // 点击移动端菜单链接后关闭菜单
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
            }
        });
    });

    // 政策卡片点击事件
    const policyCards = document.querySelectorAll('.policy-card');
    policyCards.forEach(card => {
        card.addEventListener('click', () => {
            const policyId = parseInt(card.dataset.id);
            openPolicyModal(policyId);
        });
    });

    // 弹窗关闭按钮
    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.addEventListener('click', closePolicyModal);
    }

    // 点击弹窗背景关闭
    const modal = document.getElementById('policyModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closePolicyModal();
            }
        });
    }

    // ESC键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePolicyModal();
        }
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderCases();
    renderPolicies();
    initEventListeners();
});
