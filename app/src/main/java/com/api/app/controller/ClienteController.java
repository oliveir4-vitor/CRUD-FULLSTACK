package com.api.app.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.api.app.model.Cliente;
import com.api.app.service.ClienteService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/api/cliente")
@RequiredArgsConstructor
public class ClienteController {
    
    private final ClienteService clienteService;

    @GetMapping
    public List<Cliente> todosClientes() {
        List<Cliente> clientes = clienteService.todosClientes();
        return clientes;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cliente> idCliente(@PathVariable Long id) {
        return ResponseEntity.ok(clienteService.encontraCliente(id));
    }

    @PostMapping
    public ResponseEntity<Cliente> addCliente(@RequestBody Cliente cliente) {
        return ResponseEntity.ok(clienteService.adicionaCliente(cliente));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Cliente> atualizaCliente(@PathVariable Long id, @RequestBody Cliente cliente) {
        return ResponseEntity.ok(clienteService.atualizaCliente(id, cliente));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletaCliente(@PathVariable Long id) {
        clienteService.deletaCliente(id);
        return ResponseEntity.ok().build();
    }
}
