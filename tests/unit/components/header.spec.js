import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Header from '@/components/Header.vue'

describe('Header Component', () => {
  // Test 1: Verifica que se pase el título como prop
  it('renderiza el título correctamente cuando se pasa como prop', () => {
    const title = 'Te lo Vendo'
    const wrapper = mount(Header, {
      props: {
        title: title,
        color: '#000000' // color por defecto para esta prueba
      }
    })
    
    expect(wrapper.text()).toContain(title)
  })

  // Test 2: Verifica que se pasen tanto el título como el color
  it('aplica el título y el color correctamente cuando se pasan como props', () => {
    const title = 'Te lo Vendo'
    const color = '#FF0000'
    const wrapper = mount(Header, {
      props: {
        title,
        color
      }
    })
    
    // Verifica el título
    expect(wrapper.text()).toContain(title)
    
    // Verifica el color de fondo usando el estilo calculado
    const header = wrapper.find('header')
    expect(header.attributes('style')).toContain('background-color: rgb(255, 0, 0)')
  })
})
