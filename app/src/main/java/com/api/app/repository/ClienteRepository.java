package com.api.app.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.api.app.model.Cliente;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    
    /*
     * Esse método é um derived query method do Spring Data JPA.
     * O Spring lê o nome do método (existsByEmail) e automaticamente cria a query SQL equivalente
     * 
     * SELECT CASE WHEN COUNT(*) > 0 THEN true ELSE false END
     * FROM cliente
     * WHERE email = :email

     */
    boolean existsByEmail(String email);
}
