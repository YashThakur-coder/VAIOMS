import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Network, Cpu, Cloud, Shield, Activity, Zap, 
  CheckCircle2, Factory, Car, Building2, HeartPulse, TreePine, Globe, ChevronRight, Share2
} from 'lucide-react';
import HighlightText from '../components/HighlightText';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const fadeLeftVariant = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const fadeRightVariant = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const TelecomIoT = () => {
  const [deviceCount, setDeviceCount] = useState(2458900);
  
  // Simulate counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setDeviceCount(prev => prev + Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ background: 'var(--bg-primary)', position: 'relative' }}>
      
      {/* HEADER SECTION */}
      <section className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.4rem 1rem', background: 'rgba(0, 245, 160, 0.1)', border: '1px solid rgba(0, 245, 160, 0.3)', borderRadius: '30px', color: '#00F5A0', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              <div className="iot-pulse-dot" /> CONNECTED ECOSYSTEM
            </div>
            <h2 className="heading-xl" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Internet of Things (IoT)<br/>
              <span className="glow-text-green" style={{ fontSize: '2.5rem' }}>Connecting Intelligence Beyond Networks</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.7, maxWidth: '900px', margin: '0 auto' }}>
              Empowering enterprises with intelligent IoT ecosystems that connect billions of devices, sensors, gateways, edge computing platforms, cloud infrastructure, AI analytics, and business applications into one secure, scalable, and intelligent digital ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 1: INTRODUCTION */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
            <motion.div variants={fadeLeftVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ flex: '1 1 500px' }}>
              <h3 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>Connecting the Physical World Through Intelligent IoT</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                The Internet of Things (IoT) transforms physical assets into intelligent, connected systems by integrating smart sensors, secure communication networks, edge computing, cloud platforms, and artificial intelligence. Modern enterprises leverage IoT to monitor assets in real time, automate operations, predict failures before they occur, optimize energy consumption, enhance customer experiences, and improve operational efficiency across every industry.
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                Our enterprise IoT platform enables organizations to connect millions of devices securely while delivering actionable insights through AI-driven analytics, predictive maintenance, automation, and seamless integration with existing enterprise systems including OSS/BSS, ERP, CRM, and cloud-native platforms.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                {[
                  'Real-Time Asset Monitoring', 'Predictive Maintenance', 'AI-Powered Analytics', 
                  'Edge Intelligence', 'Device Lifecycle Management', 'Secure IoT Communication', 
                  'Cloud Integration', 'Industrial Automation', 'Remote Monitoring', 'Digital Twin Enablement'
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#E0E0E0', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={16} color="#00F5A0" /> {item}
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div variants={fadeRightVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ flex: '1 1 400px', position: 'relative' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(0, 245, 160, 0.2)', borderRadius: '24px', padding: '1rem', height: '500px', position: 'relative', overflow: 'hidden', boxShadow: '0 0 40px rgba(0, 245, 160, 0.1)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '16px', backgroundImage: 'url(/images/iot_smart_grid.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem', background: 'linear-gradient(to top, rgba(5,5,5,0.95), transparent)', borderRadius: '0 0 16px 16px' }}>
                    <div style={{ color: '#00F5A0', fontWeight: 700, letterSpacing: '1px', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>SMART INDUSTRIAL GRID</div>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: '1.2rem' }}>Real-time cyber-physical synchronization across millions of IoT sensors</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: IoT ECOSYSTEM ARCHITECTURE */}
      <section className="section-padding" style={{ background: 'rgba(10,10,12,0.6)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Enterprise IoT Ecosystem</h2>
            <p style={{ color: '#00F5A0', fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>From Sensors to <HighlightText text="AI" />-Driven Business Intelligence</p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            {/* LEVEL 1: SMART SENSORS */}
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>LEVEL 1: SMART SENSORS</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {['Temperature', 'Pressure', 'Humidity', 'Motion', 'Environmental', 'Gas', 'Vibration', 'Flow', 'Level', 'Current', 'Voltage', 'Light', 'GPS', 'Proximity', 'Industrial Cameras', 'Smart Meters'].map(sensor => (
                  <div key={sensor} className="iot-mini-card">
                    <Activity size={20} color="#00F5A0" style={{ marginBottom: '0.5rem', margin: '0 auto' }} />
                    <span style={{ fontSize: '0.8rem' }}>{sensor}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* LEVEL 2: CONNECTIVITY */}
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>LEVEL 2: SECURE CONNECTIVITY LAYER</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {['5G', 'LTE', 'NB-IoT', 'LoRaWAN', 'WiFi', 'Ethernet', 'Bluetooth LE', 'Zigbee', 'Thread', 'MQTT', 'CoAP', 'OPC-UA', 'Modbus', 'CAN Bus'].map(conn => (
                  <div key={conn} className="iot-mini-card" style={{ background: 'rgba(0, 212, 255, 0.05)', borderColor: 'rgba(0, 212, 255, 0.2)' }}>
                    <Network size={20} color="#00D4FF" style={{ marginBottom: '0.5rem', margin: '0 auto' }} />
                    <span style={{ fontSize: '0.8rem' }}>{conn}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
              {/* LEVEL 3: EDGE COMPUTING */}
              <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>LEVEL 3: EDGE INTELLIGENCE</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {['Industrial PCs', 'Embedded Controllers', 'PLCs', 'Edge AI', 'Raspberry Pi', 'GPU Servers', 'Protocol Converters', 'Industrial Routers', 'Edge Gateways', 'Low Latency', 'Offline AI'].map(item => (
                    <span key={item} style={{ padding: '0.4rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '0.85rem' }}><HighlightText text={item} /></span>
                  ))}
                </div>
              </motion.div>

              {/* LEVEL 4: GATEWAY */}
              <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>LEVEL 4: SECURE GATEWAY LAYER</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {['Authentication', 'Translation', 'Aggregation', 'Local Processing', 'Firewall', 'Provisioning', 'Certificates', 'Remote Config', 'Synchronization'].map(item => (
                    <span key={item} style={{ padding: '0.4rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '0.85rem' }}><HighlightText text={item} /></span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* LEVEL 5: CLOUD PLATFORM */}
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>LEVEL 5: CLOUD & DATA PLATFORM</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {['Cloud Storage', 'Big Data', 'AI Models', 'Machine Learning', 'Predictive Analytics', 'Digital Twins', 'Data Lakes', 'Visualization', 'Business Intelligence', 'Real-Time Dashboards', 'REST APIs', 'Microservices', 'Event Streaming'].map(cloud => (
                  <div key={cloud} className="iot-mini-card" style={{ background: 'rgba(138, 43, 226, 0.05)', borderColor: 'rgba(138, 43, 226, 0.2)' }}>
                    <Cloud size={20} color="#8A2BE2" style={{ marginBottom: '0.5rem', margin: '0 auto' }} />
                    <span style={{ fontSize: '0.8rem' }}>{cloud}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* LEVEL 6: ENTERPRISE APPLICATIONS */}
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>LEVEL 6: ENTERPRISE APPLICATIONS</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {[
                  { name: 'Smart City', icon: <Building2 /> },
                  { name: 'Smart Manufacturing', icon: <Factory /> },
                  { name: 'Smart Energy', icon: <Zap /> },
                  { name: 'Healthcare', icon: <HeartPulse /> },
                  { name: 'Smart Agriculture', icon: <TreePine /> },
                  { name: 'Transportation', icon: <Car /> }
                ].map(app => (
                  <div key={app.name} className="iot-card" style={{ alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
                    <div style={{ color: '#00F5A0', marginBottom: '1rem' }}>{app.icon}</div>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{app.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INDUSTRIES WE SERVE */}
      <section className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-md">INDUSTRIES WE SERVE</h2>
          </motion.div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { title: 'Manufacturing', desc: 'Predictive Maintenance • Machine Health • Production Monitoring • Quality Control • Asset Tracking' },
              { title: 'Energy', desc: 'Smart Grid • Solar Farms • Wind Turbines • Remote Monitoring • Power Analytics' },
              { title: 'Healthcare', desc: 'Connected Medical Devices • Patient Monitoring • Asset Tracking • Hospital Automation' },
              { title: 'Agriculture', desc: 'Precision Farming • Weather Monitoring • Livestock Tracking • Soil Sensors • Automated Irrigation' },
              { title: 'Telecommunications', desc: 'Tower Monitoring • Generator Monitoring • Battery Health • Fuel Management • Network Analytics' },
              { title: 'Smart Cities', desc: 'Traffic Monitoring • Parking Systems • Street Lighting • Waste Management • Public Safety' },
              { title: 'Logistics', desc: 'Fleet Tracking • Cold Chain Monitoring • Warehouse Automation • GPS Tracking' }
            ].map((ind, i) => (
              <motion.div key={i} variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="iot-card">
                <h3 style={{ fontSize: '1.2rem', color: '#00F5A0', marginBottom: '1rem' }}><HighlightText text={ind.title} /></h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}><HighlightText text={ind.desc} /></p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: PLATFORM CAPABILITIES */}
      <section className="section-padding" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-md">PLATFORM CAPABILITIES</h2>
          </motion.div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            {[
              'Device Provisioning', 'OTA Firmware Updates', 'Remote Diagnostics', 'Device Health', 
              'AI Analytics', 'Alert Management', 'Workflow Automation', 'Role-Based Access', 
              'API Gateway', 'MQTT Broker', 'Digital Twin', 'Event Processing', 'Dashboard Builder', 
              'Predictive Maintenance', 'Edge AI', 'Cloud Synchronization', 'Identity Management', 
              'Encryption', 'High Availability', 'Auto Scaling'
            ].map((cap, i) => (
              <motion.div key={i} variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ padding: '0.8rem 1.5rem', background: 'rgba(15,15,20,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '30px', fontSize: '0.9rem', fontWeight: 600, color: '#E0E0E0' }}>
                {cap}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: LIVE ENTERPRISE DASHBOARD */}
      <section className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ background: 'rgba(10,10,12,0.8)', border: '1px solid rgba(0, 212, 255, 0.2)', borderRadius: '24px', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #00D4FF, #00F5A0)' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>LIVE ENTERPRISE DASHBOARD</h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Global Infrastructure Telemetry</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="iot-pulse-dot" /> <span style={{ fontSize: '0.85rem', color: '#00F5A0' }}>SYSTEM ONLINE</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
              <div className="iot-dashboard-widget">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Connected Devices</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#00D4FF', fontFamily: 'Space Grotesk' }}>{deviceCount.toLocaleString()}</div>
              </div>
              <div className="iot-dashboard-widget">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Online Status</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#00F5A0', fontFamily: 'Space Grotesk' }}>99.97%</div>
              </div>
              <div className="iot-dashboard-widget">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Events Today</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#8A2BE2', fontFamily: 'Space Grotesk' }}>18.6B</div>
              </div>
              <div className="iot-dashboard-widget">
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}><HighlightText text="AI" /> Predictions</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white', fontFamily: 'Space Grotesk' }}>97.4%</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE OUR IoT PLATFORM */}
      <section className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="heading-md">WHY CHOOSE OUR PLATFORM</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Shield />, title: 'Enterprise Security', tags: ['Zero Trust', 'TLS Encryption', 'Secure Boot', 'Identity Access'] },
              { icon: <Globe />, title: 'Massive Scalability', tags: ['Millions of Devices', 'Auto Scaling', 'Cloud Native'] },
              { icon: <Cpu />, title: '<HighlightText text="AI" /> Intelligence', tags: ['Predictive Maintenance', 'Forecasting', 'Anomaly Detection'] },
              { icon: <Share2 />, title: 'Open Integration', tags: ['REST APIs', 'MQTT', 'OSS/BSS', 'SAP', 'Salesforce'] },
              { icon: <Zap />, title: 'Edge Computing', tags: ['Ultra Low Latency', 'Offline Processing', 'Real-Time'] },
              { icon: <Cloud />, title: 'Global Deployment', tags: ['Hybrid Cloud', 'Multi Region', '99.999% Availability'] }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="iot-card" style={{ borderColor: 'rgba(0, 245, 160, 0.2)' }}>
                <div style={{ color: '#00F5A0', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}><HighlightText text={feature.title} /></h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {feature.tags.map(tag => <span key={tag} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>{tag}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: ENTERPRISE IoT PROCESS */}
      <section className="section-padding" style={{ overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ marginBottom: '3rem' }}>
            <h2 className="heading-md">ENTERPRISE IoT PROCESS</h2>
            <p style={{ color: 'var(--text-secondary)' }}>The complete data journey from edge to intelligence.</p>
          </motion.div>
          
          <div className="iot-flow-container">
            {['Sensors', 'Connectivity', 'Edge Devices', 'IoT Gateway', 'Cloud Platform', 'Artificial Intelligence', 'Digital Twin', 'Business Apps', 'Analytics', 'Enterprise Decisions'].map((step, i, arr) => (
              <React.Fragment key={step}>
                <div className="iot-flow-node">{step}</div>
                {i < arr.length - 1 && <div className="iot-flow-arrow"><ChevronRight size={24} /></div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: TECHNOLOGY STACK */}
      <section className="section-padding">
        <div className="container">
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="heading-md">TECHNOLOGY STACK</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { category: 'Hardware', items: 'Industrial Sensors, Edge Devices, PLCs, Controllers, Smart Meters' },
              { category: 'Protocols', items: 'MQTT, AMQP, CoAP, HTTP, OPC-UA, Modbus, CAN' },
              { category: 'Cloud', items: 'AWS, Microsoft Azure, Google Cloud, Private Cloud' },
              { category: 'Databases', items: 'PostgreSQL, MongoDB, InfluxDB, Redis, TimescaleDB' },
              { category: 'AI', items: 'Machine Learning, Computer Vision, Predictive Analytics, NLP' }
            ].map((stack, i) => (
              <motion.div key={i} variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} className="iot-card">
                <h3 style={{ fontSize: '1.2rem', color: '#00D4FF', marginBottom: '1rem', borderBottom: '1px solid rgba(0,212,255,0.2)', paddingBottom: '0.5rem' }}><HighlightText text={stack.category} /></h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}><HighlightText text={stack.items} /></p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: CALL TO ACTION */}
      <section className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(0, 245, 160, 0.15) 0%, transparent 60%)', zIndex: -1 }} />
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div variants={fadeUpVariant} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 className="heading-xl" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Build Your Intelligent Connected Enterprise</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.7, marginBottom: '3rem' }}>
              Accelerate digital transformation with enterprise-grade Internet of Things solutions that seamlessly connect devices, networks, cloud platforms, AI, and business systems. From smart manufacturing and utilities to telecommunications and smart cities, our IoT platform delivers real-time intelligence, automation, predictive insights, and scalable infrastructure for the future.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-cyan-solid" style={{ backgroundColor: '#00F5A0', color: '#000', boxShadow: '0 0 15px rgba(0, 245, 160, 0.3)' }}>
                Explore IoT Solutions
              </button>
              <button className="btn-secondary" style={{ borderColor: '#00F5A0', color: '#00F5A0' }}>
                Talk to an IoT Expert
              </button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default TelecomIoT;
